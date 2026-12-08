
import { Search } from "lucide-react";

interface SearchAppProps {
    label: string,
    value: string,
    onChange: (value: string) => void
}
export default function SearchApp({label, value, onChange}: SearchAppProps) {
    return (
        <div className="relative flex-1">
          <label className="sr-only" htmlFor="clients-search">{label}</label>
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
          <input
            id="clients-search"
            type="search"
            value={value}
            placeholder={label}
            onChange={(event) => onChange(event.target.value)}
            className="w-full rounded-lg border border-slate-300 bg-white py-2 pl-9 pr-3 text-sm dark:border-slate-700 dark:bg-slate-900 md:max-w-md"
          />
        </div>
    )
}
