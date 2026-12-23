import ApplicationTable from './ApplicationTable'

const EmployerApplications = () => {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Applications</h1>
                <p className="mt-1 text-sm text-muted-foreground">
                    Review and manage candidates who have applied to your jobs.
                </p>
            </div>
            <ApplicationTable />
        </div>
    )
}

export default EmployerApplications
