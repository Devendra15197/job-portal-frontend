import { useMemo, useState } from 'react'
import {
    Bell,
    BriefcaseBusiness,
    CalendarClock,
    Clock3,
    Filter,
    Search,
    Sparkles,
    Star,
    UsersRound,
} from 'lucide-react'
import { Card, CardContent } from '../../../components/ui/card'
import { Button } from '../../../components/ui/button'
import { Input } from '../../../components/ui/input'
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '../../../components/ui/select'
import { applications as dummyApplications } from '../../user/Applications/dummyApplications'
import ApplicationTable from './ApplicationTable'

const EmployerApplications = () => {
    const [search, setSearch] = useState('')
    const [statusFilter, setStatusFilter] = useState('ALL')
    const [jobFilter, setJobFilter] = useState('ALL')
    const [scoreFilter, setScoreFilter] = useState('ALL')
    const [sortOrder, setSortOrder] = useState('NEWEST')
    const [showStarred, setShowStarred] = useState(false)
    const [showUnread, setShowUnread] = useState(false)
    const [starredIds, setStarredIds] = useState(() => new Set(
        dummyApplications.filter((application) => application.isStarred).map((application) => application.id)
    ))
    const [unreadIds, setUnreadIds] = useState(() => new Set(dummyApplications.map((application) => application.id)))

    const jobs = useMemo(() => {
        const uniqueJobs = new Map()
        dummyApplications.forEach(({ job }) => {
            if (job?.id) uniqueJobs.set(job.id, job.title)
        })
        return [...uniqueJobs.entries()]
    }, [])

    const filteredApplications = useMemo(() => {
        const normalizedSearch = search.trim().toLowerCase()

        return [...dummyApplications]
            .filter((application) => {
                const candidateName = application.candidate?.fullName?.toLowerCase() ?? ''
                const jobTitle = application.job?.title?.toLowerCase() ?? ''
                const score = application.screening?.overallScore
                const matchesSearch = !normalizedSearch || candidateName.includes(normalizedSearch) || jobTitle.includes(normalizedSearch)
                const matchesStatus = statusFilter === 'ALL' || application.status === statusFilter
                const matchesJob = jobFilter === 'ALL' || String(application.job?.id) === jobFilter
                const matchesScore = scoreFilter === 'ALL'
                    || (scoreFilter === 'HIGH' && score >= 75)
                    || (scoreFilter === 'MEDIUM' && score >= 40 && score < 75)
                    || (scoreFilter === 'LOW' && score < 40)

                return matchesSearch
                    && matchesStatus
                    && matchesJob
                    && matchesScore
                    && (!showStarred || starredIds.has(application.id))
                    && (!showUnread || unreadIds.has(application.id))
            })
            .sort((first, second) => {
                const dateDifference = new Date(second.appliedAt) - new Date(first.appliedAt)
                return sortOrder === 'OLDEST' ? -dateDifference : dateDifference
            })
    }, [search, statusFilter, jobFilter, scoreFilter, sortOrder, showStarred, showUnread, starredIds, unreadIds])

    const pendingCount = dummyApplications.filter((application) => application.status === 'PENDING').length
    const shortlistedCount = dummyApplications.filter((application) => application.screening?.overallScore >= 90).length
    const unreadCount = unreadIds.size
    const updateIdSet = (setIds, id, enabled) => setIds((current) => {
        const next = new Set(current)
        if (enabled) next.add(id)
        else next.delete(id)
        return next
    })

    return (
        <div className="space-y-6">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Applications</h1>
                    <p className="mt-1 text-sm text-muted-foreground">
                        Review and manage all candidate applications.
                    </p>
                </div>
            </div>

            <section aria-label="Application summary" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <SummaryCard title="Total" value={dummyApplications.length} icon={UsersRound} iconStyle="bg-slate-100 text-slate-700" />
                <SummaryCard title="Pending" value={pendingCount} icon={Clock3} iconStyle="bg-amber-100 text-amber-700" />
                <SummaryCard title="Auto Shortlisted" value={shortlistedCount} detail="AI score ≥ 90" icon={Sparkles} iconStyle="bg-emerald-100 text-emerald-700" />
                <SummaryCard title="Unread" value={unreadCount} detail="need attention" icon={Bell} iconStyle="bg-rose-100 text-rose-700" />
            </section>

            <Card>
                <CardContent className="gap-4 p-4 sm:p-5">
                    <div className="flex flex-col gap-3 xl:flex-row xl:items-center">
                        <div className="relative min-w-56 flex-1">
                            <Search aria-hidden="true" className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                            <Input
                                value={search}
                                onChange={(event) => setSearch(event.target.value)}
                                placeholder="Search by candidate name or job title..."
                                aria-label="Search applications"
                                className="pl-9"
                            />
                        </div>

                        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 xl:flex">
                            <Select value={jobFilter} onValueChange={setJobFilter}>
                                <SelectTrigger aria-label="Filter by job" className="w-full xl:w-36">
                                    <BriefcaseBusiness className="size-4 text-muted-foreground" />
                                    <SelectValue placeholder="All Jobs" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="ALL">All Jobs</SelectItem>
                                    {jobs.map(([id, title]) => <SelectItem key={id} value={String(id)}>{title}</SelectItem>)}
                                </SelectContent>
                            </Select>
                            <Select value={scoreFilter} onValueChange={setScoreFilter}>
                                <SelectTrigger aria-label="Filter by AI score" className="w-full xl:w-36">
                                    <Sparkles className="size-4 text-muted-foreground" />
                                    <SelectValue placeholder="Any AI Score" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="ALL">Any AI Score</SelectItem>
                                    <SelectItem value="HIGH">High · 75%+</SelectItem>
                                    <SelectItem value="MEDIUM">Medium · 40–74%</SelectItem>
                                    <SelectItem value="LOW">Low · under 40%</SelectItem>
                                </SelectContent>
                            </Select>
                            <Select value={sortOrder} onValueChange={setSortOrder}>
                                <SelectTrigger aria-label="Sort applications" className="w-full xl:w-36">
                                    <CalendarClock className="size-4 text-muted-foreground" />
                                    <SelectValue placeholder="Newest First" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="NEWEST">Newest First</SelectItem>
                                    <SelectItem value="OLDEST">Oldest First</SelectItem>
                                </SelectContent>
                            </Select>
                            <div className="flex gap-2">
                                <Button
                                    type="button"
                                    variant={showStarred ? 'secondary' : 'outline'}
                                    size="sm"
                                    aria-pressed={showStarred}
                                    onClick={() => setShowStarred((shown) => !shown)}
                                    className="flex-1"
                                >
                                    <Star aria-hidden="true" className="size-4" />
                                    Starred
                                </Button>
                                <Button
                                    type="button"
                                    variant={showUnread ? 'secondary' : 'outline'}
                                    size="sm"
                                    aria-pressed={showUnread}
                                    onClick={() => setShowUnread((shown) => !shown)}
                                    className="flex-1"
                                >
                                    <Filter aria-hidden="true" className="size-4" />
                                    Unread
                                </Button>
                            </div>
                        </div>
                    </div>

                    <div className="-mx-1 flex gap-1 overflow-x-auto border-b px-1 pb-2" role="tablist" aria-label="Filter by application status">
                        {statusTabs.map(({ label, value }) => {
                            const count = value === 'ALL'
                                ? dummyApplications.length
                                : dummyApplications.filter((application) => application.status === value).length
                            const active = statusFilter === value

                            return (
                                <button
                                    key={value}
                                    type="button"
                                    role="tab"
                                    aria-selected={active}
                                    onClick={() => setStatusFilter(value)}
                                    className={`shrink-0 rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${active ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:bg-muted hover:text-foreground'}`}
                                >
                                    {label}<span className="ml-1.5 opacity-70">{count}</span>
                                </button>
                            )
                        })}
                    </div>

                    <ApplicationTable
                        applications={filteredApplications}
                        isFullMode
                        starredIds={starredIds}
                        unreadIds={unreadIds}
                        onStarChange={(id, enabled) => updateIdSet(setStarredIds, id, enabled)}
                        onReadChange={(id, isRead) => updateIdSet(setUnreadIds, id, !isRead)}
                    />
                </CardContent>
            </Card>
        </div>
    )
}

const statusTabs = [
    { label: 'All', value: 'ALL' },
    { label: 'Pending', value: 'PENDING' },
    { label: 'Reviewing', value: 'REVIEWING' },
    { label: 'Shortlisted', value: 'SHORTLISTED' },
    { label: 'Interview Scheduled', value: 'INTERVIEW_SCHEDULED' },
    { label: 'Hired', value: 'HIRED' },
    { label: 'Rejected', value: 'REJECTED' },
]

const SummaryCard = ({ title, value, detail, icon: Icon, iconStyle }) => (
    <Card>
        <CardContent className="flex min-h-24 flex-row items-center justify-between gap-3 p-4">
            <div>
                <p className="text-sm text-muted-foreground">{title}</p>
                <p className="mt-0.5 text-2xl font-bold tracking-tight">{value}</p>
                {detail && <p className="mt-0.5 text-xs text-muted-foreground">{detail}</p>}
            </div>
            <span className={`flex size-10 shrink-0 items-center justify-center rounded-lg ${iconStyle}`}>
                <Icon aria-hidden="true" className="size-5" />
            </span>
        </CardContent>
    </Card>
)

export default EmployerApplications
