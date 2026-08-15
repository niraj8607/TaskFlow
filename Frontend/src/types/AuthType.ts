import type React from "react";

// Login data interface
export interface LoginData {
    email: string;
    password: string;
}

// Register data interface
export interface RegisterData {
    name: string;
    profilePicture?: File;
    email: string;
    password: string;
    role?: "admin" | "user";
}

// User data interface (from backend)
export interface User {
    _id: string;
    name: string;
    email: string;
    role: "admin" | "user";
    profilePicture?: string | null;
    isVerified: boolean;
}

// Auth state interface
export interface AuthState {
    user: User | null;
    token: string | null;
}

// Auth response interface
export interface AuthResponse {
    user: User;
    accessToken: string;
}

// Legacy User interface (for backward compatibility)
export interface IUser {
    name: string;
    profilePicture: string;
    email: string;
    password: string;
    role: "admin" | "user";
    accessToken: string;
    otp: string;
    otpExpires: Date;
    isVerified: boolean;
}

// auth context type
export interface AuthContextType {
    user: User | null;
    setUser: React.Dispatch<React.SetStateAction<User | null>>;
    token: string | null;
    setToken: React.Dispatch<React.SetStateAction<string | null>>;
    loading: boolean;
    setLoading: React.Dispatch<React.SetStateAction<boolean>>;
}