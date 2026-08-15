import mongoose, { Schema, Model } from "mongoose";
import bcrypt from 'bcrypt';
import { IUser } from '../types/auth.types';

// interface for user methods
export interface IUserMethods {
    comparePassword: (password: string) => Promise<boolean>;
}

// type for user model
type userModel = Model<IUser, {}, IUserMethods>;

// user schema define
const userSchema: Schema<IUser> = new Schema({
    name: {
        type: String,
        required: [true, "Name is required to create an account"]
    },
    profilePicture: {
        type: String,
        default: null
    },
    email: {
        type: String,
        required: [true, "Email is required to create an accont"],
        unique: [true, "Email already exists"]
    },
    password: {
        type: String,
        required: [true, "Password is required to create an account"],
        minLength: [8, "Password must be at least 8 characters long"],
        validate: {
            validator: function (value: string) {
                return /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/.test(value);
            },
            message: "Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character"
        },
        select: false
    },
    role: {
        type: String,
        enum: ["user", "admin"],
        default: "user"
    },
    accessToken: {
        type: String,
        default: null
    }, 
    otp: {
        type: String,
        default: null
    },
    otpExpires: {
        type: Date,
        default: null
    },
    isVerified: {
        type: Boolean,
        default: false
    }
}, {
    timestamps: true
});

// before saving password make it hash
userSchema.pre("save", async function (): Promise<void> {
    if (!this.isModified("password")) return;

    this.password = await bcrypt.hash(this.password, 10);
});

// compare password with hash
userSchema.methods.comparePassword = async function (password: string): Promise<boolean> {
    return bcrypt.compare(password, this.password);
}

const User = mongoose.model<IUser, userModel>("User", userSchema);
export default User; 