import type { User } from "../types/AuthType";

type props = {
    userMember: User[];
    selectedUser: User[];
    setSelectedUser: (user: User[]) => void;
    setValue: (name: string, value: any) => void;
    setShowUserModel: (show: boolean) => void;
}

export default function UserModel({ userMember, selectedUser, setSelectedUser, setValue, setShowUserModel }: props) {
    return (
        <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <div className="bg-slate-900 border border-white/10 p-7 rounded-3xl w-full max-w-md shadow-2xl">
                {/* Header */}
                <div className="mb-6">
                    <h2 className="text-xl font-bold text-slate-50">Assign Members</h2>
                    <p className="text-slate-400 text-sm mt-1">Select users to assign to this task.</p>
                </div>

                {/* User List Container */}
                <div className="space-y-2 max-h-72 overflow-y-auto pr-2 custom-scrollbar">
                    {userMember?.map((user) => {
                        const isChecked = selectedUser.some((u) => u._id === user._id);

                        return (
                            <label
                                key={user._id}
                                className={`flex items-center justify-between p-3 rounded-xl cursor-pointer transition-all duration-200 border ${isChecked
                                        ? 'bg-indigo-600/10 border-indigo-500/30'
                                        : 'bg-slate-950/30 border-transparent hover:bg-slate-800/50'
                                    }`}
                            >
                                <div className="flex items-center gap-3">
                                    <input
                                        className="hidden"
                                        type="checkbox"
                                        checked={isChecked}
                                        onChange={(e) => {
                                            if (e.target.checked) {
                                                setSelectedUser([...selectedUser, user]);
                                            } else {
                                                setSelectedUser(selectedUser.filter((u) => u._id !== user._id));
                                            }
                                        }}
                                    />
                                    <div className="relative">
                                        <img
                                            src={user.profilePicture!}
                                            alt={user.name}
                                            className="w-11 h-11 rounded-full object-cover border-2 border-slate-800"
                                        />
                                        {isChecked && (
                                            <div className="absolute -right-1 -bottom-1 bg-indigo-600 rounded-full p-1 border-2 border-slate-900">
                                                <svg className="w-2 h-2 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={4} d="M5 13l4 4L19 7" />
                                                </svg>
                                            </div>
                                        )}
                                    </div>
                                    <div>
                                        <p className="text-slate-50 text-sm font-semibold">{user.name}</p>
                                        <p className="text-slate-500 text-xs">{user.email}</p>
                                    </div>
                                </div>

                                {/* Custom Radio/Check visual */}
                                <div className={`w-5 h-5 rounded-full border-2 transition-all ${isChecked ? 'bg-indigo-600 border-indigo-600' : 'border-slate-700'
                                    }`}>
                                    {isChecked && <div className="w-full h-full flex items-center justify-center text-[10px] text-white">✓</div>}
                                </div>
                            </label>
                        );
                    })}
                </div>

                {/* Actions */}
                <div className="flex flex-col gap-3 mt-8">
                    <button
                        onClick={() => {
                            setValue("assignedTo", selectedUser.map((u) => ({ _id: u._id })));
                            setShowUserModel(false);
                        }}
                        className="w-full py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl transition-all shadow-indigo-500/20 active:scale-[0.98] cursor-pointer"
                    >
                        Confirm Assignment
                    </button>

                    <button
                        onClick={() => setShowUserModel(false)}
                        className="w-full py-3 bg-slate-800 hover:bg-slate-700 text-slate-300 font-medium rounded-xl transition-all cursor-pointer"
                    >
                        Cancel
                    </button>
                </div>
            </div>
        </div>
    );
}
