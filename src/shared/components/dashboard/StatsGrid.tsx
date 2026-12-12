import DashboardCard from "./DashboardCard"
import type { CardModel } from "@/domain/card.type"

const statsData: CardModel[] = [
    {
        title: 'Ingresos del Mes',
        value: '$28,450',
        numericValue: 28450,
        prefix: '$',
        change: '+12.5%',
        trend: 'up',
        icon: 'DollarSign',
        accentGradient: 'income',
        iconGradient: 'from-emerald-500 to-teal-500',
    },
    {
        title: 'Pendientes por Cobrar',
        value: '$4,360',
        numericValue: 4360,
        prefix: '$',
        change: '-2.1%',
        trend: 'down',
        icon: 'Clock',
        accentGradient: 'pending',
        iconGradient: 'from-amber-500 to-orange-500',
    },
    {
        title: 'Pacientes del Mes',
        value: '142',
        numericValue: 142,
        change: '+15.2%',
        trend: 'up',
        icon: 'Users',
        accentGradient: 'patients',
        iconGradient: 'from-violet-500 to-purple-500',
    },
    {
        title: 'Nuevos este Mes',
        value: '18',
        numericValue: 18,
        change: '+22.5%',
        trend: 'up',
        icon: 'TrendingUp',
        accentGradient: 'new',
        iconGradient: 'from-lime-500 to-emerald-500',
    },
]

export default function StatsGrid() {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {statsData.map((stat, index) => (
                <DashboardCard key={index} stat={stat} />
            ))}
        </div>
    )
}
