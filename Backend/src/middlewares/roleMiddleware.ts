import { Request, Response, NextFunction } from "express";
import { ErrorHandler } from "../utils/errorHandler";

const roleMiddleware = (...role: string[]) => {
    return (req: Request, _res: Response, next: NextFunction) => {

        // check user role
        if (!req.user) {
            throw new ErrorHandler("Not authenticated", 401);
        }

        // check user role
        if (!role.includes(req.user.role)) {
            throw new ErrorHandler("Access denied", 403);
        }

        next();
    }
}

export default roleMiddleware;
