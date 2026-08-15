import { useState } from "react";
import Slidebar from "../components/Slidebar"
import { useAuth } from "../context/AuthContext";
import { AdminActions } from "../pages/admin/AdminActions";
import { userActions } from "../pages/user/userActions";
import { Outlet } from "react-router-dom";

function DashboardLayout() {
    const { user } = useAuth();
    const [activeTab, setActiveTab] = useState("Dashboard");

    return (
        <div className="flex h-screen bg-slate-950 text-slate-50 font-sans overflow-hidden">

            {/* --- LEFT SIDEBAR --- */}
            <Slidebar
                activeTab={activeTab}
                setActiveTab={setActiveTab}
                actions={user?.role === "admin" ? AdminActions : userActions}
                user={user!}
            />

            {/* --- MAIN CONTENT AREA --- */}
            <main className="flex flex-col flex-1 overflow-hidden">

                {/* Content Render Area */}
                <section className="flex-1 overflow-y-auto p-8 custom-scrollbar w-full">
                    <Outlet />
                </section>
            </main>
        </div>
    );
}

export default DashboardLayout