import { Mail, Briefcase, CheckCircle2, Clock, AlertCircle, ListTodo } from "lucide-react";
import type { UserData } from "../types/TaskType";
import { useState } from "react";
import { MemberModel } from "./MemberModel";
import type { User } from "../types/AuthType";

function UserCard({ user }: { user: UserData[] }) {
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const members = user.filter((u) => u.role === "user");
  const [openModal, setOpenModal] = useState(false);

  if (openModal) return <MemberModel selectedUser={selectedUser!} setOpenModal={setOpenModal} />;

  return (  
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {members.map((u) => (
        <div
          key={u._id}
          className="group relative bg-slate-900/40 border border-white/5 rounded-3xl p-6 backdrop-blur-md transition-all duration-300 hover:border-indigo-500/30"
        >
          <div className="relative z-10 flex flex-col items-center text-center">
            {/* Profile Picture with Glow */}
            <div className="relative mb-4">
              <div className="absolute -inset-1 bg-linear-to-tr from-indigo-500 to-emerald-500 rounded-full blur opacity-25 group-hover:opacity-50 transition-opacity"></div>
              <img
                src={u.profilePicture}
                alt={u.name}
                className="relative w-20 h-20 rounded-full object-cover border-2 border-slate-800"
              />
            </div>

            {/* User Info */}
            <h2 className="text-slate-50 text-xl font-bold tracking-tight">{u.name}</h2>
            <div className="flex items-center gap-1.5 mt-1 text-slate-400">
              <Briefcase size={14} className="text-indigo-400" />
              <p className="text-xs font-medium uppercase tracking-wider">{u.role}</p>
            </div>

            <div className="flex items-center gap-1.5 mt-2 text-slate-500 hover:text-slate-300 transition-colors">
              <Mail size={14} />
              <p className="text-sm">{u.email}</p>
            </div>

            {/* Task Stats Grid */}
            <div className="grid grid-cols-4 gap-3 w-full mt-8 pt-6 border-t border-white/5">
              <div className="flex flex-col items-center">
                <div className="flex items-center gap-1 text-emerald-400 mb-1">
                  <ListTodo size={14} />
                  <span className="text-sm font-bold">{u.taskCount}</span>
                </div>
                <span className="text-[10px] text-slate-500 uppercase font-semibold">Total tasks</span>
              </div>

              <div className="flex flex-col items-center">
                <div className="flex items-center gap-1 text-emerald-400 mb-1">
                  <CheckCircle2 size={14} />
                  <span className="text-sm font-bold">{u.completedTasks}</span>
                </div>
                <span className="text-[10px] text-slate-500 uppercase font-semibold">Completed</span>
              </div>

              <div className="flex flex-col items-center border-x border-white/5">
                <div className="flex items-center gap-1 text-indigo-400 mb-1">
                  <Clock size={14} />
                  <span className="text-sm font-bold">{u.inProgressTasks}</span>
                </div>
                <span className="text-[10px] text-slate-500 uppercase font-semibold">In Progress</span>
              </div>

              <div className="flex flex-col items-center">
                <div className="flex items-center gap-1 text-amber-400 mb-1">
                  <AlertCircle size={14} />
                  <span className="text-sm font-bold">{u.pendingTasks}</span>
                </div>
                <span className="text-[10px] text-slate-500 uppercase font-semibold">Pending</span>
              </div>
            </div>

            {/* View Profile Action */}
            <button onClick={() => {
              setOpenModal(!openModal)
              setSelectedUser(u)
            }} className="mt-6 w-full py-2.5 rounded-xl bg-slate-800 hover:bg-red-500 text-white text-sm font-semibold transition-all duration-200 cursor-pointer">
              Delete User
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default UserCard;