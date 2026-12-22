import { Card, CardContent } from '../../../components/ui/card'

const StatsCard = ({ title, value, icon: Icon, iconStyle }) => (
    <Card className="transition-shadow hover:shadow-md">
        <CardContent className="flex min-h-28 flex-row items-center justify-between gap-4">
            <div className="space-y-2">
                <p className="text-sm font-medium text-muted-foreground">{title}</p>
                <p className="text-3xl font-semibold tracking-tight">{value}</p>
            </div>
            <div className={`flex size-12 shrink-0 items-center justify-center rounded-xl ${iconStyle}`}>
                <Icon aria-hidden="true" className="size-6" />
            </div>
        </CardContent>
    </Card>
)

export default StatsCard