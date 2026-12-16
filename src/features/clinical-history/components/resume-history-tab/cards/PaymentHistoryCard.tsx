import { Card, CardContent } from "@/shared/components/ui/card"
import { Progress } from "@/shared/components/ui/progress"
import { formatNumber } from "@/shared/utils/number.util"

interface PaymentHistoryCardProps {
    total?: number
    totalPaid: number
}

export default function PaymentHistoryCard({ total = 0, totalPaid }: PaymentHistoryCardProps) {
    const pending = total - totalPaid
    const percentagePaid = total > 0 ? Math.round((totalPaid / total) * 100) : 0

    return (
        <Card>
            <CardContent className="p-4 space-y-4">
                <div className="flex items-center justify-between">
                    <h2 className="text-lg font-medium ">Historial de pagos</h2>
                </div>
                <div className="flex flex-col gap-4">
                    <div className="flex justify-between">
                        <p className="text-ink-muted">Total del tratamiento</p>
                        <p className="text-ink  font-medium">${formatNumber(total)}</p>
                    </div>
                    <div className="flex justify-between">
                        <p className="text-ink-muted">Pagado</p>
                        <p className="text-green-500 dark:text-green-400 font-medium">${formatNumber(totalPaid)}</p>
                    </div>
                    <div className="flex justify-between">
                        <p className="font-medium ">Pendiente</p>
                        <p className="text-red-500 dark:text-green-400 font-medium">${formatNumber(pending)}</p>
                    </div>
                    <Progress value={percentagePaid} />
                </div>
            </CardContent>
        </Card>
    )
}
