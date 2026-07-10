"use client";

interface HistorySearchProps {
  search: string;
  setSearch: React.Dispatch<React.SetStateAction<string>>;
}
export default function HistorySearch({
  search,
  setSearch,
}: HistorySearchProps) {
  return (
    <input
      type="text"
      placeholder="Search prompts..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      className="w-full rounded-lg border border-slate-700 bg-slate-900 px-4 py-3 text-white outline-none focus:border-blue-500"
    />
  );
}
