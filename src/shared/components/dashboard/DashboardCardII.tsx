import ProgressComponent from "../commons/ProgressComponent"

interface DashboardCardProps {
    title: string
    value: number
}

export default function DashboardCardII({ title, value }: DashboardCardProps) {
    return (
        <div className="flex-1 flex items-center gap-3 bg-surface backdrop-blur-xl rounded-2xl p-6 border-border shadow-md hover:shadow-xl hover:shadow-slate-200/20 dark:hover:shadow-slate-900/20 transition-all duration-300 group">
                <div className="ml-6">
                   <ProgressComponent size={100} sizeText={20} value={value} label="" />
                </div>
                <div className={"text-ink font-semibold "}>
                    {title}
                </div>
        </div>
    )
}