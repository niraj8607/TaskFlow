import { Request, Response } from 'express';
import { asyncHandler } from '../utils/asyncHandler';
import { uploadImage } from '../services/storage.service';
import User from '../models/auth.model';
import { ErrorHandler } from '../utils/errorHandler';
import jwt from 'jsonwebtoken';
import Email from '../services/mail';
import { generateOTP } from '../services/OTPGen';
import bcrypt from 'bcrypt';

/**
 * @desc Register a new user
 * @route POST /api/auth/register
 * @access public
 */
const registerUser = asyncHandler(async (req: Request, res: Response) => {
    const { name, email, password, role } = req.body;
    const { file } = req;

    if (!name || !email || !password || !file || !role) {
        throw new ErrorHandler('All fields are required', 400);
    }

    const isUserExists = await User.findOne({ email });

    if (isUserExists) {
        throw new ErrorHandler('User already exists', 400);
    }

    const profilePicture = await uploadImage(file!);

    // Generate OTP
    const otp = generateOTP();
    const otpExpires = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes
    // Send OTP to user
    await Email(email, otp);
    const hashOTP = await bcrypt.hash(otp, 10);

    if (role === 'admin') {
        await User.create({
            name,
            email,
            password,
            profilePicture,
            otp: hashOTP,
            otpExpires,
            isVerified: true,
            role: 'admin'
        })
    } else {
        await User.create({
            name,
            email,
            password,
            profilePicture,
            otp: hashOTP,
            otpExpires,
            isVerified: false,
            role: 'user'
        })
    }

    res.status(201).json({
        success: true,
        message: 'User registered successfully. Please check your email for OTP.'
    })
});

/**
 * @desc Login user
 * @route POST /api/auth/login
 * @access public
 */
const loginUser = asyncHandler(async (req: Request, res: Response) => {
    const { email, password } = req.body;

    if (!email || !password) {
        throw new ErrorHandler('All fields are required', 400);
    }

    const user = await User.findOne({ email }).select('+password');

    if (!user) {
        throw new ErrorHandler('Invalid email or password', 401);
    }

    const isPasswordValid = await user.comparePassword(password);

    if (!isPasswordValid) {
        throw new ErrorHandler('Invalid email or password', 401);
    }

    // Generate refreshToken
    const refreshToken = jwt.sign({ id: user._id }, process.env.JWT_SECRET!, { expiresIn: '7d' });
    // Set refreshToken in cookie
    res.cookie('refreshToken', refreshToken, {
        httpOnly: true,
        secure: true,
        sameSite: 'strict',
        maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
    })

    // Generate accessToken
    const accessToken = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET!, { expiresIn: '15m' });

    res.status(200).json({
        success: true,
        message: 'User logged in successfully',
        accessToken,
        user: {
            _id: user._id,
            name: user.name,
            email: user.email,
            profilePicture: user.profilePicture,
            role: user.role,
            isVerified: user.isVerified
        }
    })
});

/**
 * @desc Logout user
 * @route POST /api/auth/logout
 * @access private
 */
const logoutUser = asyncHandler(async (_req: Request, res: Response) => {
    res.clearCookie('refreshToken');
    res.status(200).json({
        success: true,
        message: 'User logged out successfully'
    })
});

/**
 * @desc Refresh token
 * @route POST /api/auth/refresh
 * @access private
 */
const refreshToken = asyncHandler(async (req: Request, res: Response) => {
    const { refreshToken } = req.cookies;

    if (!refreshToken) {
        throw new ErrorHandler('Token is required', 401);
    }

    // Verify refresh token
    const decoded = jwt.verify(refreshToken, process.env.JWT_SECRET!) as { id: string };

    const user = await User.findById(decoded.id);

    if (!user) {
        throw new ErrorHandler('User not found', 404);
    }

    // Generate new access token
    const newAccessToken = jwt.sign({ id: decoded.id, role: user.role }, process.env.JWT_SECRET!, { expiresIn: '15m' });

    res.status(200).json({
        success: true,
        message: 'Token refreshed successfully',
        accessToken: newAccessToken,
        user: {
            _id: user._id,
            name: user.name,
            email: user.email,
            profilePicture: user.profilePicture,
            role: user.role,
            isVerified: user.isVerified
        }
    })
});

/**
 * @desc Verify email
 * @route POST /api/auth/verify-email
 * @access private
 */
const emailVerification = asyncHandler(async (req: Request, res: Response) => {
    const { email, OTP } = req.body;

    if (!email || !OTP) {
        throw new ErrorHandler('Email and OTP are required', 400);
    }

    const user = await User.findOne({ email });

    if (!user) {
        throw new ErrorHandler('User not found', 404);
    }

    const isOTPValid = await bcrypt.compare(OTP, user.otp!);

    // Check if OTP has expired
    if (!user.otpExpires || user.otpExpires < new Date()) {
        throw new ErrorHandler('OTP has expired', 400);
    }

    if (!isOTPValid) {
        throw new ErrorHandler('Invalid OTP', 400);
    }

    user.isVerified = true;
    user.otpExpires = null;
    user.otp = null;
    await user.save();

    res.status(200).json({
        success: true,
        message: 'Email verified successfully'
    })
});

/**
 * @desc Resend OTP 
 * @route POST /api/auth/resend-otp
 * @access private
 */
const resendOTP = asyncHandler(async (req: Request, res: Response) => {
    const { email } = req.body;

    if (!email) {
        throw new ErrorHandler('Email is required', 400);
    }

    const user = await User.findOne({ email });

    if (!user) {
        throw new ErrorHandler('User not found', 404);
    }

    if (user.isVerified) {
        throw new ErrorHandler('Email is already verified', 400);
    }

    const otp = generateOTP();
    await Email(email, otp);

    // otp to hash
    const hashedOTP = await bcrypt.hash(otp, 10);
    user.otp = hashedOTP;
    user.otpExpires = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes
    await user.save();

    res.status(200).json({
        success: true,
        message: 'OTP sent successfully'
    })
});

/**
 * @desc Get current user
 * @route GET /api/auth/me
 * @access private
 */
const getCurrentUser = asyncHandler(async (req: Request, res: Response) => {
    const user = await User.findById(req.user?.id).select("-otp -otpExpires");

    if (!user) {
        throw new ErrorHandler('User not found', 404);
    }

    res.status(200).json({
        success: true,
        user
    })
});

export default {
    registerUser,
    loginUser,
    logoutUser,
    refreshToken,
    emailVerification,
    resendOTP,
    getCurrentUser
}