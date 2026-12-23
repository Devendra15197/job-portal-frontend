import { TrendingUp } from 'lucide-react'
import { FileText } from 'lucide-react'
import { UserCheck } from 'lucide-react'
import { Briefcase } from 'lucide-react'
import { PlusCircle } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Button } from '../../../components/ui/button'
import StatsCard from './StatsCard'
import AiScreeningInsights from './AiScreeningInsights'
import RecentApplicationsTable from './RecentApplicationsTable'

const Dashboard = () => {
    const stats = [
        {
            title: 'Total Jobs Posted',
            value: 10,
            icon: Briefcase,
            iconStyle: 'bg-blue-50 text-blue-600',
        },
        {
            title: 'Active Jobs',
            value: 5,
            icon: TrendingUp,
            iconStyle: 'bg-emerald-50 text-emerald-600',
        },
        {
            title: 'Applications Received',
            value: 15,
            icon: FileText,
            iconStyle: 'bg-violet-50 text-violet-600',
        },
        {
            title: 'Shortlisted / Interviewed',
            value: 8,
            icon: UserCheck,
            iconStyle: 'bg-amber-50 text-amber-600',
        }
    ]

    return (
        <div className="space-y-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
                    <p className="mt-1 text-sm text-muted-foreground">
                        Welcome back! Here's an overview of your hiring activity.
                    </p>
                </div>
                <Button asChild size="lg">
                    <Link to="/employer/jobs/create">
                        <PlusCircle aria-hidden="true" className="size-5" />
                        Create Job
                    </Link>
                </Button>
            </div>

            <section
                aria-label="Hiring statistics"
                className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
            >
                {stats.map((stat) => <StatsCard key={stat.title} {...stat} />)}
            </section>

            {/* Ai Screening Insights  */}
            <AiScreeningInsights />

            {/* Recent Application Table  */}
            <RecentApplicationsTable />
        </div>
    )
}

export default Dashboard
