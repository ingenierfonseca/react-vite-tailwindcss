interface StatCardProps {
    icon: React.ReactNode
    label: string
    value: number
    color: string
}

export default function StatCard({ icon, label, value, color }: StatCardProps) {
    return (
        <div className="flex items-center gap-3 p-4 bg-surface-muted  rounded-xl border-t-4 border-accent  shadow-sm">
            <div className={`p-2.5 rounded-xl ${color}`}>
                {icon}
            </div>
            <div>
                <p className="text-xs text-ink-muted">{label}</p>
                <p className="text-xl font-bold text-ink">{value}</p>
            </div>
        </div>
    )
}
