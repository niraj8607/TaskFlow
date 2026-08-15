import { ShieldAlert, ArrowRight } from "lucide-react";
import type { User } from "../types/AuthType";
type props = {
    user: User;
}
const VerificationBanner = ({ user }: props) => {
    console.log(user)
    function handleVerify() {

    }
    return (
        <div className="w-full mb-4">
            <div className="relative overflow-hidden bg-slate-900/40 border border-amber-500/20 rounded-2xl backdrop-blur-md">
                <div className="absolute -left-10 -top-10 w-32 h-32 bg-amber-500/5 rounded-full blur-3xl" />

                <div className="px-6 py-3 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                        <div className="shrink-0 w-10 h-10 bg-amber-500/10 rounded-xl flex items-center justify-center text-amber-500">
                            <ShieldAlert size={20} />
                        </div>
                        <div>
                            <p className="text-slate-50 text-sm font-semibold tracking-tight">
                                Account Unverified
                            </p>
                            <p className="text-slate-400 text-xs">
                                Verify your email to unlock full task management features.
                            </p>
                        </div>
                    </div>

                    <button onClick={handleVerify} className="group flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-slate-950 px-5 py-2 rounded-xl text-xs font-bold transition-all shadow-lg shadow-amber-500/10 active:scale-95 cursor-pointer">
                        Verify Now
                        <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default VerificationBanner; 