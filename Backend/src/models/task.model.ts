import mongoose, { Schema } from "mongoose";
import { ITask } from "../types/task.types";

// task schema
const taskSchema: Schema<ITask> = new Schema({
    title: {
        type: String,
        required: [true, "Title is required"],
        trim: true
    },
    description: {
        type: String,
        required: [true, "Description is required"],
        trim: true
    },
    status: {
        type: String,
        enum: ['Pending', 'In-Progress', 'Completed'],
        default: 'Pending'
    },
    priority: {
        type: String,
        enum: ['Low', 'Medium', 'High'],
        default: 'Medium'
    },
    userId: {
        type: mongoose.Types.ObjectId,
        ref: 'User',
        required: [true, "User is required"]
    },
    assignedTo: { //assigned to
        type: [mongoose.Types.ObjectId],
        ref: 'User',
        required: [true, "Assigned to is required"]
    },
    dueDate: {
        type: Date,
        default: null
    },
    attachments: {
        type: [String],
        default: []
    },
    checkList: {
        type: [{
            title: String,
            isCompleted: Boolean
        }],
        default: []
    },
    progress: {
        type: Number,
        default: 0
    }
}, {
    timestamps: true
});

// task model
const Task = mongoose.model<ITask>("Task", taskSchema);

export default Task;