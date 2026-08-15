import { Download, FileText, Loader2, Users } from "lucide-react";
import { useGetUsersQuery, useLazyDownloadUserReportQuery } from "../features/tasks/TaskApi"
import UserCard from "./UserCard";
import toast from "react-hot-toast";

function Member() {
  const { data } = useGetUsersQuery();
  const [triggerDownloadReport, { isFetching }] = useLazyDownloadUserReportQuery();
  if (!data) return null;

  async function handleReport() {
    try {
      const blob = await triggerDownloadReport().unwrap();

      const url = window.URL.createObjectURL(blob);

      const link = document.createElement("a");
      link.href = url;
      link.download = "report.xlsx";
      link.click();
    } catch (error) {
      toast.error("Failed to download Report");
    }
  }

  return (
    <>
      <div className="mb-6 flex justify-between">
        <div>
          <div className="flex items-center gap-2">
            <Users size={20} className="text-indigo-400" />
            <h2 className="text-xl font-semibold text-slate-100">Team Members</h2>
          </div>
          <p className="text-slate-400 text-sm mt-1">Manage team members</p>
        </div>

        <button
          onClick={handleReport}
          disabled={isFetching}
          className={`relative flex items-center justify-center gap-2 px-6 py-2.5 rounded-md font-bold transition-all duration-200 ${isFetching ? "bg-slate-800 text-slate-500 cursor-not-allowed" : "bg-indigo-600 hover:bg-indigo-500 text-white cursor-pointer"}`}
        >
          {isFetching ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Generating...</span>
            </>
          ) : (
            <>
              <FileText className="w-4 h-4" />
              <span>Download Report</span>
              <Download className="w-4 h-4 ml-1 opacity-50 group-hover:opacity-100 transition-opacity" />
            </>
          )}
        </button>
      </div>
      <UserCard user={data!.usersWithCounts!} />
    </>
  )
}

export default Member