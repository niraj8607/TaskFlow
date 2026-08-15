import { Request, Response, NextFunction } from "express";
import { ErrorHandler } from "../utils/errorHandler";
import { asyncHandler } from "../utils/asyncHandler";
import jwt from 'jsonwebtoken';
import { AuthUser } from "../types/auth.types";

const authMiddleware = asyncHandler(async (req: Request, _res: Response, next: NextFunction) => {
    const token = req.headers.authorization?.split(' ')[1];

    // check token
    if (!token) {
        throw new ErrorHandler("Unauthorized", 401);
    }

    // verify token
    const decode = jwt.verify(token, process.env.JWT_SECRET!) as AuthUser;

    // attach user to request
    req.user = decode;

    // next middleware
    next();
});

export default authMiddleware;