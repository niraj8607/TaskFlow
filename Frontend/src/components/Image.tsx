import type { User } from "../types/AuthType"

function Image({ user }: { user: User[] }) {
    if (!user || user.length === 0) return null;

    const visibleUsers = user.slice(0, 3);
    const remainingCount = user.length - 3;

    return (
        <div className="flex items-center -space-x-3">
            {visibleUsers.map((u) => (
                <div key={u._id}>
                    <img
                        className="h-10 w-10 object-cover rounded-full border-2 border-white"
                        src={u.profilePicture!}
                        alt={u.name}
                    />
                </div>
            ))}

            {remainingCount > 0 && (
                <div className="h-10 w-10 flex items-center justify-center rounded-full bg-gray-200 border-2 border-white text-sm font-bold text-slate-900">
                    +{remainingCount}
                </div>
            )}
        </div>
    );
}

export default Image