import { asyncHandler } from "../utils/asyncHandler";
import { Request, Response } from "express";
import { generateTask } from "../services/generateTask";

const generateTaskController = asyncHandler(async (req: Request, res: Response) => {
    const { title } = req.body;

    const task = await generateTask(title);
    
    res.json({
        success: true,
        message: "successfully generated task",
        task
    });
});

export default generateTaskController;