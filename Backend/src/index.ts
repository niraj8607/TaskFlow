import express from 'express';
import authRouter from './routes/auth.route';
import cors from 'cors'; 
import cookieParser from 'cookie-parser';
import { errorMiddleware } from './middlewares/Error';
import userRouter from './routes/user.router';
import taskRouter from './routes/task.route';
import reportRouter from './routes/report.route';
import aiRouter from './routes/ai.route';

export const app = express();

/**
 * @middlewares
 */
app.use(express.json()); 
app.use(cookieParser());
app.use(cors({
    origin: process.env.CLIENT_URL, 
    credentials: true,
}))

/**
 * @routes route for authentication
*/
app.use("/api/auth", authRouter); 

/**
 * @routes routes for user 
 * @access only admin (get or delete users)
*/
app.use("/api/users", userRouter); 

/**
 * @routes routes for task 
 * @access all users (get tasks)
 */
app.use("/api/tasks", taskRouter); 

/**
 * @route routes for export report
 * @access private only admin
 */
app.use("/api/report", reportRouter); 

/**
 * @route route for ai
 * @access only admin 
 */
app.use("/api/ai", aiRouter); 

/**
 * @error middleware
 */
app.use(errorMiddleware);