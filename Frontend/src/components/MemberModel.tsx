import { useDeleteUserMutation } from "../features/tasks/TaskApi";
import type { User } from "../types/AuthType";
import Loader from "./Loader";

type props = {
    setOpenModal: (value: boolean) => void;
    selectedUser: User
}
export function MemberModel({ setOpenModal, selectedUser }: props) {
    const [deleteUser, { isLoading }] = useDeleteUserMutation();

    if (isLoading) return <Loader />;
    return (
        <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <div className="bg-slate-900 border border-white/10 p-7 rounded-3xl w-full max-w-md shadow-2xl">

                <h2 className="text-xl font-semibold text-slate-200">
                    Confirm Delete
                </h2>

                <p className="text-slate-400 mt-2">
                    Are you sure you want to delete this User? This action cannot be undone.
                </p>

                {/* Buttons */}
                <div className="flex justify-end gap-3 mt-6">
                    <button
                        onClick={() => setOpenModal(false)}
                        className="px-4 py-2 rounded border border-gray-300 text-slate-100 hover:bg-gray-100 hover:text-gray-900 transition cursor-pointer"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={() => {
                            setOpenModal(true)
                            deleteUser(selectedUser._id)
                        }}
                        className="px-4 py-2 rounded bg-indigo-500 text-white hover:bg-indigo-600 transition cursor-pointer"
                    >
                        Delete
                    </button>
                </div>
            </div>
        </div>
    );
}