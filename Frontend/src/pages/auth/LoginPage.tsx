import '../../App.css';

import z from 'zod';

import { useForm } from 'react-hook-form';

import { zodResolver } from '@hookform/resolvers/zod';

import authImg from '../../assets/auth.png';

import type { LoginData } from '../../types/AuthType';

import { Eye, EyeOff, Loader2, LockIcon, MailIcon } from 'lucide-react';

import { useState } from 'react';

import { Link, useNavigate } from 'react-router-dom';

import api from '../../api/api';

import { API_ENDPOINTS } from '../../constants/api';

import { useAuth } from '../../context/AuthContext';

import { useRedirectPath } from '../../hooks/useRedirectPath';
import toast from 'react-hot-toast';



const schema = z.object({

    email: z.string().email("Invalid email address"),

    password: z.string().min(8, "Password must be at least 8 characters long"),

});



function LoginPage() {

    const { register, handleSubmit, formState: { errors } } = useForm({

        resolver: zodResolver(schema)

    });

    const [showPassword, setShowPassword] = useState(false);

    const { user, setUser, setToken } = useAuth();

    const navigate = useNavigate();

    const [loader, setLoader] = useState(false);
    const redirectPath = useRedirectPath({ role: user?.role! });


    async function onsubmit(data: LoginData) {

        try {
            setLoader(true);

            const res = await api.post(API_ENDPOINTS.AUTH.LOGIN, data);

            setUser(res.data.user);

            setToken(res.data.accessToken);

            navigate(redirectPath);

        } catch (error: any) {

            toast.error(error?.response?.data?.message, {
                style: {
                    color: "white",
                    background: "#ef4444"
                }
            });

        } finally {

            setLoader(false);

        }

    }



    return (

        <div className="h-screen flex bg-slate-950 text-slate-50 overflow-hidden font-sans">



            {/* Left side: Image */}

            <div className='hidden lg:flex w-1/3 h-full items-center justify-start bg-slate-900/50 border-r border-white/5'>

                <div className="relative">

                    {/* Subtle Glow behind image */}

                    <div className="absolute -inset-4 bg-indigo-500/20 blur-3xl rounded-full"></div>

                    <img src={authImg} alt="auth" className='relative h-145 w-auto object-contain drop-shadow-2xl' />

                </div>

            </div>



            {/* Right side: Login Form */}

            <div className='w-full lg:w-2/3 h-full flex flex-col items-center justify-center px-8 sm:px-12'>



                <div className='w-full max-w-md space-y-8'>

                    {/* Header */}

                    <div className="text-center lg:text-left">

                        <h1 className="text-4xl font-bold tracking-tight">Welcome back</h1>

                        <p className="text-slate-400 mt-2">Enter your details to manage your tasks.</p>

                    </div>



                    <form onSubmit={handleSubmit(onsubmit)} className='flex flex-col gap-5'>



                        {/* Email Field */}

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



                        {/* Password Field */}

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

                                    className="absolute right-3 top-3.5 text-slate-500 hover:text-slate-400 cursor-pointer"

                                >

                                    {showPassword ? <EyeOff className='h-6 w-6' /> : <Eye className='h-6 w-6' />}

                                </button>

                            </div>

                            {errors.password && <span className="text-xs text-rose-500 ml-1">{errors.password.message}</span>}

                        </div>



                        {/* Submit Button */}

                        <button

                            type="submit"

                            className="mt-2 w-full py-3.5 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold transition-all duration-200 active:scale-[0.98] border border-slate-700 flex items-center justify-center cursor-pointer"

                        >

                            {loader ? <Loader2 className="animate-spin" /> : "Log In"}

                        </button>

                    </form>



                    {/* Footer Text */}

                    <p className="text-center text-slate-400 text-sm">

                        Don't have an account? <Link to="/register" className="text-indigo-400 font-medium hover:underline">Sign up</Link>

                    </p>

                </div>

            </div>

        </div>

    );

}



export default LoginPage; 