import { useNavigate } from "react-router-dom";
import { AlertCircle, Home } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useRedirectPath } from "../hooks/useRedirectPath";

function DefineError({ errTitle, errMessage }: { errTitle: string, errMessage: string }) {
    const { user } = useAuth();
    const navigate = useNavigate();

    const handleRedirect = () => {
        navigate(useRedirectPath({ role: user?.role! }));
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-950 text-slate-50">
            <div className="max-w-md w-full mx-auto p-8">
                <div className="text-center">
                    {/* Icon */}
                    <div className="mx-auto w-16 h-16 bg-amber-500/20 rounded-full flex items-center justify-center mb-6">
                        <AlertCircle className="w-8 h-8 text-amber-500" />
                    </div>

                    {/* Title */}
                    <h1 className="text-3xl font-bold text-white mb-2">{errTitle}</h1>
                    <p className="text-slate-400 mb-8">
                        {errMessage}
                    </p>

                    {/* Action Buttons */}
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <button
                            onClick={handleRedirect}
                            className="inline-flex items-center justify-center px-6 py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-medium rounded transition-colors duration-200 cursor-pointer"
                        >
                            <Home className="w-4 h-4 mr-2" />
                            Go Home
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default DefineError;
