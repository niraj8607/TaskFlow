import z from 'zod';
import { useForm } from 'react-hook-form';
import type { RegisterData } from '../../types/AuthType';
import { zodResolver } from '@hookform/resolvers/zod';
import { Briefcase, Eye, EyeOff, Loader2, LockIcon, MailIcon, Upload, User } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import VerifyCode from '../../components/VerifyCode';
import api from '../../api/api';
import { API_ENDPOINTS } from '../../constants/api';
import toast from 'react-hot-toast';

const schema = z.object({
    profilePicture: z.instanceof(File),
    name: z.string().min(1, 'Name is required'),
    email: z.string().email('Invalid email'),
    role: z.enum(['admin', 'user']),
    password: z.string().min(8, 'Password must be at least 8 characters'),
});

function RegisterPage() {
    const { register, handleSubmit, formState: { errors } } = useForm({
        resolver: zodResolver(schema)
    });
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [preview, setPreview] = useState<string | null>(null);
    const [email, setEmail] = useState("");
    const [isVerifying, setIsVerifying] = useState(false);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setPreview(URL.createObjectURL(file));
            register("profilePicture", { value: file });
        }
    };

    async function onSubmit(data: RegisterData) {
        const formData = new FormData();
        formData.append('name', data.name);
        formData.append('email', data.email);
        formData.append('role', data.role!);
        formData.append('password', data.password);
        if (data.profilePicture) {
            formData.append('profilePicture', data.profilePicture);
        }
        try {
            setLoading(true);
            const res = await api.post(API_ENDPOINTS.AUTH.REGISTER, formData);
            toast.success(res.data.message, {
                style: {
                    color: "white",
                    background: "#22c55e"
                }
            });
            setEmail(data.email);
            setIsVerifying(true);
        } catch (error: any) {
            toast.error(error?.response?.data?.message, {
                style: {
                    color: "white",
                    background: "#ef4444"
                }
            });
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="min-h-screen flex bg-slate-950 text-slate-50 overflow-y-auto py-12 px-4">
            {isVerifying ?
                (<VerifyCode email={email} />) : (
                    (
                        <div className="max-w-2xl w-full mx-auto flex flex-col items-center">

                            {/* Header */}
                            <div className="text-center mb-8">
                                <h1 className="text-3xl font-bold tracking-tight">Create your account</h1>
                                <p className="text-slate-400 mt-2">Join our task management community</p>
                            </div>

                            <form onSubmit={handleSubmit(onSubmit)} className="w-full grid grid-cols-1 md:grid-cols-2 gap-6 bg-slate-900/40 p-8 rounded-3xl border border-white/5 backdrop-blur-sm">

                                {/* Profile Picture Upload - Full Width */}
                                <div className="md:col-span-2 flex flex-col items-center gap-4 mb-4">
                                    <div className="relative group">
                                        <div className="w-24 h-24 rounded-full bg-slate-800 border-2 border-dashed border-slate-700 flex items-center justify-center overflow-hidden transition-all group-hover:border-indigo-500">
                                            {preview ? (
                                                <img src={preview} alt="Preview" className="w-full h-full object-cover" />
                                            ) : (
                                                <Upload className="w-8 h-8 text-slate-500 group-hover:text-indigo-400" />
                                            )}
                                        </div>
                                        <input
                                            type="file"
                                            accept="image/*"
                                            onChange={handleFileChange}
                                            className="absolute inset-0 opacity-0 cursor-pointer"
                                        />
                                    </div>
                                    <span className="text-sm text-slate-400">Upload Profile Picture</span>
                                    {errors.profilePicture && <span className="text-xs text-rose-500">{errors.profilePicture.message}</span>}
                                </div>

                                {/* Name Field */}
                                <div className="flex flex-col gap-1.5">
                                    <label className="text-sm font-medium text-slate-300 ml-1">Full Name</label>
                                    <div className="relative">
                                        <User className="absolute left-3 top-3.5 w-5 h-5 text-slate-500" />
                                        <input
                                            {...register("name")}
                                            placeholder="John Doe"
                                            className="w-full bg-slate-950 border border-slate-800 text-white rounded-xl pl-10 pr-4 py-3 focus:ring-2 focus:ring-indigo-500/50 outline-none transition-all"
                                        />
                                    </div>
                                    {errors.name && <span className="text-xs text-rose-500 ml-1">{errors.name.message}</span>}
                                </div>

                                {/* Role Field */}
                                <div className="flex flex-col gap-1.5">
                                    <label className="text-sm font-medium text-slate-300 ml-1">Job Role</label>
                                    <div className="relative">
                                        <Briefcase className="absolute left-3 top-3.5 w-5 h-5 text-slate-500" />
                                        <select {...register("role")} className="w-full bg-slate-950 border border-slate-800 text-white rounded-xl pl-10 pr-4 py-3 focus:ring-2 focus:ring-indigo-500/50 outline-none transition-all">
                                            <option value="">Select Role</option>
                                            <option value="admin">Admin</option>
                                            <option value="user">User</option>
                                        </select>
                                    </div>
                                    {errors.role && <span className="text-xs text-rose-500 ml-1">{errors.role.message}</span>}
                                </div>

                                {/* Email Field - Full Width */}
                                <div className="md:col-span-2 flex flex-col gap-1.5">
                                    <label className="text-sm font-medium text-slate-300 ml-1">Email Address</label>
                                    <div className="relative">
                                        <MailIcon className="absolute left-3 top-3.5 w-5 h-5 text-slate-500" />
                                        <input
                                            type="email"
                                            {...register("email")}
                                            placeholder="you@example.com"
                                            className="w-full bg-slate-950 border border-slate-800 text-white rounded-xl pl-10 pr-4 py-3 focus:ring-2 focus:ring-indigo-500/50 outline-none transition-all"
                                        />
                                    </div>
                                    {errors.email && <span className="text-xs text-rose-500 ml-1">{errors.email.message}</span>}
                                </div>

                                {/* Password Field - Full Width */}
                                <div className="md:col-span-2 flex flex-col gap-1.5">
                                    <label className="text-sm font-medium text-slate-300 ml-1">Password</label>
                                    <div className="relative">
                                        <LockIcon className="absolute left-3 top-3.5 w-5 h-5 text-slate-500" />
                                        <input
                                            type={showPassword ? "text" : "password"}
                                            {...register("password")}
                                            placeholder="••••••••"
                                            className="w-full bg-slate-950 border border-slate-800 text-white rounded-xl pl-10 pr-4 py-3 focus:ring-2 focus:ring-indigo-500/50 outline-none transition-all"
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setShowPassword(!showPassword)}
                                            className="absolute right-3 top-3.5 w-6 h-6 text-slate-500 cursor-pointer"
                                        >
                                            {showPassword ? <Eye className='w-6 h-6' /> : <EyeOff className='w-6 h-6' />}
                                        </button>
                                    </div>
                                    {errors.password && <span className="text-xs text-rose-500 ml-1">{errors.password.message}</span>}
                                </div>

                                {/* Submit Button */}
                                <button
                                    type="submit"
                                    className="flex items-center justify-center md:col-span-2 mt-4 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold transition-all active:scale-[0.99] cursor-pointer"
                                >
                                    {loading ? <Loader2 className='animate-spin h-5 w-5' /> : "Get Started"}
                                </button>
                            </form>

                            <p className="mt-8 text-slate-400">
                                Already have an account? <Link to="/login" className="text-indigo-400 hover:underline">Log in</Link>
                            </p>
                        </div>
                    )
                )
            }
        </div>
    )
}

export default RegisterPage;