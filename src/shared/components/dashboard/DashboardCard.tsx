import type { CardModel } from "@/domain/card.type"
import { ArrowDownRight, ArrowRight, ArrowUpRight, HelpCircle } from "lucide-react"
import type { ReactElement } from "react"
import {
    DollarSign, Clock, Users, TrendingUp
} from "lucide-react"

type IconName = "DollarSign" | "Clock" | "Users" | "TrendingUp";

const icons: Record<IconName, React.ElementType> = {
  DollarSign,
  Clock,
  Users,
  TrendingUp,
};

function getIconByName(
  name?: string | null,
  fallback: React.ElementType = HelpCircle
): React.ElementType {
  if (!name) return fallback;
  return icons[name as IconName] ?? fallback;
}

interface DashboardCardProps {
    stat: CardModel
    iconClassName?: string
}

export default function DashboardCard({ stat, iconClassName }: DashboardCardProps) {
    const Icon = getIconByName(stat.icon);

    return (
        <div className="flex-1 bg-surface rounded-2xl p-6 border border-border shadow-md hover:shadow-xl hover:shadow-slate-200/20 dark:hover:shadow-slate-900/20 transition-all duration-300 group">
            <div className="flex items-start justify-between">
                <div className="flex-1">
                    <p className="text-sm font-medium text-ink mb-2">{stat.title}</p>
                    <p className="text-3xl font-bold text-ink mb-4">{stat.prefix}{stat.value}</p>
                    {stat.trend && <div className="flex items-center space-x-2">
                        {stat.trend === 'up' 
                            ? <ArrowUpRight className="w-4 h4 text-emerald-500" /> 
                            : stat.trend === 'neutral'
                                ? <ArrowRight className="w-4 h4 text-ink-muted" /> 
                                : <ArrowDownRight className="w-4 h-4 text-red-500" />
                        }
                        <span className={`text-sm font-semibold 
                            ${stat.trend === 'up' 
                                ? 'text-emerald-500' 
                                : stat.trend === 'neutral'
                                    ? 'text-ink-muted'
                                    : 'text-red-500'}`}>
                            {stat.change}
                        </span>
                        <span className="text-sm text-ink-muted">
                            vs last month
                        </span>
                    </div>}
                </div>
                <div className={`p-3 rounded-xl ${stat.bgColor} group-hover:scale-110 transition-all duration-200 ${iconClassName}`}>
                    {<Icon className={`w-6 h-6 ${stat.iconColor}`} />}
                </div>
            </div>
            <div className="hidden mt-4 h-2 bg-surface-muted rounded-full overflow-hidden">
                <div className={`h-full bg-linear-to-r ${stat.color} rounded-full transition-all duration-100`}
                    style={{ width: stat.trend === 'up' ? '75%' : '45%' }}></div>
            </div>
        </div>
    )
}


interface DashboardCardV3Props {
    title: string
    value: string
    description: string
    additionalInfo: string
    icon: ReactElement
}
export function DashboardCardV3({ title, value, description, additionalInfo, icon }: DashboardCardV3Props) {
    return (
        <div className="relative bg-surface rounded-lg border border-border shadow-md hover:shadow-xl hover:shadow-slate-200/20 dark:hover:shadow-slate-900/20 transition-all duration-300 group">
        <div className="h-1 rounded-t-2xl bg-linear-to-r from-accent via-accent/70 to-transparent" />
        <div className="px-4 py-3">
            <div className="flex gap-3 items-center">
                <div className="bg-secondary/20 dark:bg-secondary p-2 rounded-lg">
                    {icon}
                </div>
                <p className="text-[14px] text-ink font-bold">{title.toUpperCase()}</p>
            </div>
            <p className="text-secondary dark:text-ink font-bold text-2xl my-2">{value}</p>
            <p className="text-xs text-ink-muted">{description}</p>
            <div className="h-0.5 w-full my-2 border-t border-border" />
            <p className="text-xs text-ink-muted">{additionalInfo}</p>
        </div>
        </div>
    )
}

interface DashboardCardV4Props {
    title: string
    value: string
    description: string
    icon: ReactElement
    color: { bg: string; darkBg: string; text: string }
}
export function DashboardCardV4({ title, value, description, color, icon }: DashboardCardV4Props) {
    return (
        <div className="bg-surface rounded-lg shadow-md border border-border hover:shadow-xl hover:shadow-slate-200/20 dark:hover:shadow-slate-900/20 transition-all duration-300 group">
            <div className="h-1 rounded-t-2xl bg-linear-to-r from-accent via-accent/70 to-transparent" />
            <div className="p-4">
                <div className={`flex gap-3 items-center`}>
                    <div className={`p-2 rounded-lg ${color.bg} ${color.darkBg} ${color.text}`}>
                        {icon}
                    </div>
                    <p className="text-[14px] font-bold text-ink">{title.toUpperCase()}</p>
                </div>
                <p className="text-secondary dark:text-ink font-bold text-2xl my-2">{value}</p>
                <p className="text-xs text-ink-muted">{description}</p>
                <div className="h-0.5 w-full my-2 border-t border-border" />
            </div>
        </div>
    )
}