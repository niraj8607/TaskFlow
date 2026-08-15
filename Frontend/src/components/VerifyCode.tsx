import { Controller, useForm } from "react-hook-form";
import api from "../api/api";
import { API_ENDPOINTS } from "../constants/api";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useState } from "react";
import { Loader2 } from "lucide-react";

type props = {
    email: string
}

type otp = {
    otp: string;
}

function VerifyCode({ email }: props) {
    const { handleSubmit, control, formState: { errors } } = useForm<otp>({
        defaultValues: { otp: '' }
    });
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const onSubmit = async (data: otp) => {
        try {
            setLoading(true);
            const payload = {
                email,
                OTP: data.otp
            };
            const res = await api.post(API_ENDPOINTS.AUTH.VERIFY_OTP, payload);
            toast.success(res.data.message, {
                style: {
                    color: "white",
                    background: "#22c55e"
                }
            });
            if (res.status === 200) {
                navigate("/login");
            }
        } catch (error: any) {
            if (error instanceof Error) {
                toast.error('Invalid or expired OTP', {
                    style: {
                        color: "white",
                        background: "#ef4444"
                    }
                });
            }
        } finally {
            setLoading(false);
        }
    };

    const handleResendOTP = async () => {
        try {
            const res = await api.post(API_ENDPOINTS.AUTH.RESEND_OTP, { email });
            toast.success(res.data.message, {
                style: {
                    color: "white",
                    background: "#22c55e"
                }
            });
        } catch (error: any) {
            toast.error("Failed to sent OTP", {
                style: {
                    color: "white",
                    background: "#7f1d1d"
                }
            });
        }
    };

    return (
        <div className="flex items-center justify-center w-full">
            <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6">
                <div className="text-center">
                    <h2 className="text-2xl font-bold text-white mb-2">Verify Your Account</h2>
                    <p className="text-slate-400 text-sm">Enter 6-digit OTP sent to your <span className="text-indigo-400">{email}</span></p>
                </div>

                <Controller
                    name="otp"
                    control={control}
                    rules={{
                        required: "OTP is required",
                        minLength: {
                            value: 6,
                            message: "OTP must be 6 digits",
                        },
                        maxLength: {
                            value: 6,
                            message: "OTP must be 6 digits",
                        },
                        pattern: {
                            value: /^[0-9]+$/,
                            message: "Only numbers allowed",
                        },
                    }}
                    render={({ field }) => (
                        <input
                            {...field}
                            type="text"
                            inputMode="numeric"
                            maxLength={6}
                            placeholder="------"
                            className={`w-full px-4 py-3 text-center text-2xl tracking-[1em] border-2 rounded-xl outline-none transition-all duration-200${errors.otp ? "border-red-500 focus:ring-red-200" : "border-gray-300 focus:border-blue-500 focus:ring-blue-200"}`}
                        />
                    )}
                />

                {errors.otp && (
                    <p className="text-red-500 text-sm text-center">
                        Please enter valid 6-digit OTP
                    </p>
                )}

                <button
                    type="submit"
                    className="flex items-center justify-center bg-indigo-600 hover:bg-indigo-500 w-full py-3 rounded-xl font-bold text-white transition-all duration-200 active:scale-95 cursor-pointer"
                >
                    {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : "Verify Account"}
                </button>

                <p className="text-center text-slate-500 text-sm">
                    Didn't receive code?{" "}
                    <button onClick={handleResendOTP} type="button" className="text-indigo-400 hover:text-indigo-300 cursor-pointer">
                        Resend OTP
                    </button>
                </p>
            </form>
        </div>
    )
}

export default VerifyCode