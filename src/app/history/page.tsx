import HistoryList from "@/components/history/HistoryList"
import HistoryCard from "@/components/history/HistoryCard"
export default function HistoryPage(){
    return (
        <main className="min-h-screen bg-slate-950 text-white p-8"> 
        <div className="mx-auto max-w-7xl ">
            <div>
        <h1 className="text-4xl font-bold">History</h1>
        <p className="mt-2 text-slate-400"> View and manage all your saved prompts.</p>
        <HistoryList/>
        </div>
        </div>
        </main>
    )
}