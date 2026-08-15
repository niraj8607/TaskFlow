// interface for user
export interface IUser {
    name: string;
    profilePicture: string | null;
    email: string;
    password: string;
    role: string;
    accessToken: string | null;
    otp: string | null;
    otpExpires: Date | null;
    isVerified: boolean;
}


export interface AuthUser {
  id: string;
  role: string;
}
