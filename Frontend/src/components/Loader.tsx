import { Loader2 } from "lucide-react"

function Loader() {
    return (
        <div className="fixed inset-0 flex items-center justify-center bg-slate-950 z-50">
            <Loader2 className="h-10 w-10 text-indigo-500 animate-spin"/>
        </div>
        )
    }

export default Loader;