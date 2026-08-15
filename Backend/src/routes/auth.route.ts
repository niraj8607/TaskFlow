import { Router } from 'express';
import authController from '../controllers/auth.controller';
import upload from '../middlewares/upload';
import authMiddleware from '../middlewares/auth.middleware';

const authRouter = Router();

/**
 * @description register user
 * @route POST /api/auth/register
 * @access public
 */
authRouter.post("/register", upload.single("profilePicture"), authController.registerUser);

/**
 * @description login user
 * @route POST /api/auth/login
 * @access public
 */
authRouter.post("/login", authController.loginUser);

/**
 * @description logout user
 * @route POST /api/auth/logout
 * @access private
 */
authRouter.post("/logout", authMiddleware, authController.logoutUser);

/**
 * @description refresh token
 * @route POST /api/auth/refresh
 * @access public
 */
authRouter.post("/refresh", authController.refreshToken);

/**
 * @description verify email
 * @route POST /api/auth/verify-email
 * @access public
 */
authRouter.post("/verify-email", authController.emailVerification);

/**
 * @description resend otp
 * @route POST /api/auth/resend-otp
 * @access public
 */
authRouter.post("/resend-otp", authController.resendOTP);

/**
 * @description get current user
 * @route GET /api/auth/me
 * @access private
 */
authRouter.get("/me", authMiddleware, authController.getCurrentUser);

export default authRouter;