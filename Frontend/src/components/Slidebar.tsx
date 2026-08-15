import React, { useState } from "react";
import { LogOut, ChevronLeft, ChevronRight, Target } from "lucide-react"
import { useLogout } from "../hooks/useLogout";
import type { User } from "../types/AuthType";
import { NavLink } from "react-router-dom";

type Action = {
  name: string;
  icon: React.ReactElement;
  path: string;
};

type props = {
  user: User,
  actions: Action[],
  activeTab: string,
  setActiveTab: React.Dispatch<React.SetStateAction<string>>,
}

function Slidebar({ user, actions, activeTab, setActiveTab }: props) {
  const [openSlide, setOpenSlide] = useState(true);

  const handleLogout = useLogout();

  return (
    <aside className={`${openSlide ? 'w-64' : 'w-16'} flex flex-col bg-slate-900/50 border-r border-white/5 backdrop-blur-xl relative transition-all ease-in-out duration-200`}>
      {/* Logo Section */}
      <div className={`${openSlide ? 'p-5' : 'py-5'} mb-4`}>
        <div className={`flex items-center ${openSlide ? 'gap-3' : 'justify-center'}`}>
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center shadow shadow-indigo-500/20">
            <Target size={20} className="text-white" />
          </div>
          <span className={`text-xl font-bold tracking-tight ${openSlide ? 'block' : 'hidden'}`}>Taskly</span>
        </div>
      </div>

      {/* button for toggle */}
      <button
        onClick={() => setOpenSlide(!openSlide)}
        className="absolute top-5 right-3.5 p-2 rounded-full bg-slate-800/50 hover:bg-slate-700/50 transition-colors cursor-pointer"
      >
        {openSlide ? <ChevronLeft size={20} /> : <ChevronRight size={20} />}
      </button>

      {/* Navigation Links */}
      <nav className="flex-1 space-y-2">
        {actions.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            onClick={() => setActiveTab(item.name)}
            className={`relative w-full flex items-center ${openSlide ? "justify-start" : "justify-center"} gap-3 px-3 py-2.5 rounded transition-all duration-200 cursor-pointer group ${activeTab === item.name
              ? 'bg-blue-500/10 text-blue-400'
              : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-200'
              }
          `}
          >
            {/* Icon */}
            <span className={`relative transition-all duration-200 ${activeTab === item.name ? 'text-blue-400' : 'text-slate-500 group-hover:text-slate-300'}`}>
              {item.icon}
            </span>

            {/* Text */}
            <span className={`relative text-sm font-medium ${openSlide ? "" : "hidden"}`}>
              {item.name}
            </span>
          </NavLink>
        ))}
      </nav>

      {/* Bottom Actions: Account & Settings */}
      <div className="mt-auto border-t border-white/5 space-y-2">
        <button className={`w-full flex items-center gap-1 px-4 py-3 text-slate-400 hover:bg-white/5 hover:text-slate-200 transition-all cursor-pointer ${openSlide ? "" : "justify-center"}`}>
          {/* User IMG */}
          <img className="h-8 w-8 rounded-full object-cover" src={user?.profilePicture!} alt={user?.name} />
          <div className="flex flex-col items-start">
            <span className={`text-sm font-medium ${openSlide ? "" : "hidden"}`}>{user?.name}</span>
            <span className={`text-xs ${openSlide ? "" : "hidden"}`}>{user?.email}</span>
          </div>
        </button>
        <button onClick={handleLogout} className={`w-full flex items-center gap-3 px-4 py-3 text-rose-500 hover:bg-rose-500/10 transition-all mt-2 cursor-pointer ${openSlide ? "" : "justify-center"}`}>
          <LogOut size={20} />
          <span className={`text-sm font-medium ${openSlide ? "" : "hidden"}`}>Logout</span>
        </button>
      </div>
    </aside>
  )
}

export default Slidebar