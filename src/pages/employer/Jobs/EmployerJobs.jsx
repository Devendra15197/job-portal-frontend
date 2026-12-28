import { useMemo, useState } from 'react'
import {
    BriefcaseBusiness,
    CalendarClock,
    CirclePlus,
    Clock3,
    Pencil,
    MapPin,
    MoreHorizontal,
    Search,
    Trash2,
    TrendingUp,
    UsersRound,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { Badge } from '../../../components/ui/badge'
import { Button } from '../../../components/ui/button'
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '../../../components/ui/dropdown-menu'
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '../../../components/ui/table'
import { jobs as availableJobs } from '../../user/jobs/DummyJobs'

const employerId = 1
const storageKey = 'employer-job-listings'

const getSavedJobs = () => {
    try {
        return JSON.parse(window.localStorage.getItem(storageKey) || '[]')
    } catch {
        return []
    }
}

const formatEnum = (value = '') => value
    .toLowerCase()
    .split('_')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')

const formatDate = (value) => {
    if (!value) return '—'

    const date = new Date(value.length === 10 ? `${value}T00:00:00` : value)
    if (Number.isNaN(date.getTime())) return '—'

    return new Intl.DateTimeFormat('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
    }).format(date)
}

const sampleJobs = [
    {
        id: 901,
        title: 'Product Designer',
        status: 'Open',
        type: 'Full Time',
        mode: 'Remote',
        category: 'Product Design',
        location: 'New York, United States',
        applicants: 18,
        capacity: 2,
        deadline: 'Jan 30, 2027',
        posted: 'Dec 10, 2026',
    },
    {
        id: 902,
        title: 'Customer Success Associate',
        status: 'Open',
        type: 'Part Time',
        mode: 'On Site',
        category: 'Customer Support',
        location: 'Austin, United States',
        applicants: 7,
        capacity: 3,
        deadline: 'Feb 12, 2027',
        posted: 'Dec 18, 2026',
    },
    {
        id: 903,
        title: 'Talent Acquisition Partner',
        status: 'Draft',
        type: 'Contract',
        mode: 'Hybrid',
        category: 'Human Resources',
        location: 'Toronto, Canada',
        applicants: 0,
        capacity: 1,
        deadline: '—',
        posted: 'Dec 20, 2026',
    },
    {
        id: 904,
        title: 'Marketing Campaign Manager',
        status: 'Closed',
        type: 'Full Time',
        mode: 'Hybrid',
        category: 'Marketing',
        location: 'London, United Kingdom',
        applicants: 24,
        capacity: 1,
        deadline: 'Dec 1, 2026',
        posted: 'Oct 2, 2026',
    },
    {
        id: 905,
        title: 'Data Analyst',
        status: 'Expired',
        type: 'Full Time',
        mode: 'Remote',
        category: 'Data & Analytics',
        location: 'Berlin, Germany',
        applicants: 11,
        capacity: 2,
        deadline: 'Nov 15, 2026',
        posted: 'Sep 9, 2026',
    },
    {
        id: 906,
        title: 'DevOps Engineer',
        status: 'Filled',
        type: 'Full Time',
        mode: 'Hybrid',
        category: 'Engineering',
        location: 'San Francisco, United States',
        applicants: 32,
        capacity: 2,
        deadline: 'Nov 30, 2026',
        posted: 'Aug 21, 2026',
    },
]

const jobs = [
    ...availableJobs
        .filter((job) => Number(job.employerId) === employerId)
        .map((job) => ({
            id: job.id,
            title: job.title.trim(),
            status: formatEnum(job.status),
            type: formatEnum(job.jobType),
            mode: formatEnum(job.workMode),
            category: job.category?.name ?? '',
            location: [job.city, job.state, job.country].filter(Boolean).join(', ') || 'Location not specified',
            applicants: { 52: 4, 102: 8, 202: 2, 252: 0, 302: 1 }[job.id] ?? 0,
            capacity: job.openings ?? 0,
            deadline: formatDate(job.applicationDeadline ?? job.expiresAt),
            posted: formatDate(job.publishedAt ?? job.createdAt),
        })),
    ...sampleJobs,
]

const statusStyles = {
    Open: 'border-emerald-200 bg-emerald-50 text-emerald-700',
    Draft: 'border-amber-200 bg-amber-50 text-amber-700',
    Closed: 'border-slate-200 bg-slate-100 text-slate-600',
    Expired: 'border-rose-200 bg-rose-50 text-rose-700',
    Filled: 'border-violet-200 bg-violet-50 text-violet-700',
}

const EmployerJobs = () => {
    const [activeFilter, setActiveFilter] = useState('All')
    const [searchTerm, setSearchTerm] = useState('')
    const [jobListings, setJobListings] = useState(() => [...jobs, ...getSavedJobs()])

    const updateJobListings = (update) => {
        setJobListings((currentJobs) => {
            const nextJobs = update(currentJobs)
            try {
                window.localStorage.setItem(storageKey, JSON.stringify(nextJobs.filter((job) => job.isLocal)))
            } catch {
                // Keep the current session usable when browser storage is unavailable.
            }
            return nextJobs
        })
    }

    const getStatusCount = (status) => jobListings.filter((job) => job.status === status).length
    const statusFilters = [
        { label: 'All', value: 'All', count: jobListings.length },
        { label: 'Open', value: 'Open', count: getStatusCount('Open') },
        { label: 'Draft', value: 'Draft', count: getStatusCount('Draft') },
        { label: 'Closed', value: 'Closed', count: getStatusCount('Closed') },
        { label: 'Expired', value: 'Expired', count: getStatusCount('Expired') },
        { label: 'Filled', value: 'Filled', count: getStatusCount('Filled') },
    ]

    const filteredJobs = useMemo(() => {
        const query = searchTerm.trim().toLowerCase()

        return jobListings.filter((job) => {
            const matchesStatus = activeFilter === 'All' || job.status === activeFilter
            const matchesSearch = !query || `${job.title} ${job.category} ${job.type} ${job.mode} ${job.location}`.toLowerCase().includes(query)
            return matchesStatus && matchesSearch
        })
    }, [activeFilter, jobListings, searchTerm])

    const statCards = [
        { label: 'Total Jobs', value: jobListings.length, icon: BriefcaseBusiness, iconClass: 'text-slate-600' },
        { label: 'Active (Open)', value: getStatusCount('Open'), icon: TrendingUp, iconClass: 'text-emerald-600' },
        { label: 'Drafts', value: getStatusCount('Draft'), icon: Clock3, iconClass: 'text-amber-600' },
        { label: 'Total Applicants', value: jobListings.reduce((total, job) => total + job.applicants, 0), icon: UsersRound, iconClass: 'text-violet-600' },
    ]

    return (
        <section className="space-y-6" aria-labelledby="job-postings-heading">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                    <h1 id="job-postings-heading" className="text-2xl font-bold tracking-tight sm:text-3xl">
                        Job Postings
                    </h1>
                    <p className="mt-1 text-sm text-muted-foreground">
                        Manage all your job listings in one place.
                    </p>
                </div>
                <Button asChild className="w-full sm:w-auto">
                    <Link to="/employer/jobs/create">
                        <CirclePlus aria-hidden="true" className="size-4" />
                        Post a Job
                    </Link>
                </Button>
            </div>

            <section aria-label="Job posting statistics" className="grid grid-cols-1 gap-3 sm:grid-cols-2 2xl:grid-cols-4">
                {statCards.map(({ label, value, icon: Icon, iconClass }) => (
                    <article key={label} className="flex min-h-20 items-center gap-4 rounded-xl border bg-card px-4 py-3 shadow-sm">
                        <span className={`flex size-10 shrink-0 items-center justify-center rounded-lg bg-muted ${iconClass}`}>
                            <Icon aria-hidden="true" className="size-5" />
                        </span>
                        <div>
                            <p className="text-xs font-medium text-muted-foreground">{label}</p>
                            <p className="mt-0.5 text-2xl font-semibold leading-none tabular-nums">{value}</p>
                        </div>
                    </article>
                ))}
            </section>

            <section className="overflow-hidden rounded-xl border bg-card shadow-sm" aria-label="Job listings">
                <div className="flex flex-col gap-4 border-b p-4 lg:flex-row lg:items-center lg:justify-between">
                    <label className="relative block w-full lg:max-w-sm">
                        <Search aria-hidden="true" className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                        <input
                            type="search"
                            value={searchTerm}
                            onChange={(event) => setSearchTerm(event.target.value)}
                            placeholder="Search by title or category..."
                            aria-label="Search jobs by title, category, mode, or location"
                            className="h-10 w-full rounded-md border border-input bg-background pl-9 pr-3 text-sm outline-none transition-colors placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30"
                        />
                    </label>

                    <div className="flex gap-1 overflow-x-auto pb-1 lg:pb-0" role="group" aria-label="Filter jobs by status">
                        {statusFilters.map((filter) => (
                            <button
                                key={filter.value}
                                type="button"
                                onClick={() => setActiveFilter(filter.value)}
                                aria-pressed={activeFilter === filter.value}
                                className={`inline-flex shrink-0 items-center gap-1.5 rounded-md px-3 py-2 text-xs font-medium transition-colors ${activeFilter === filter.value
                                    ? 'bg-primary text-primary-foreground'
                                    : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                                    }`}
                            >
                                {filter.label}
                                <span className={activeFilter === filter.value ? 'text-primary-foreground/75' : 'text-muted-foreground'}>
                                    {filter.count}
                                </span>
                            </button>
                        ))}
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <Table>
                        <TableHeader className="bg-muted/40">
                            <TableRow className="hover:bg-transparent">
                                <TableHead className="min-w-64 px-5">Job Title</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead>Type / Mode</TableHead>
                                <TableHead>Location</TableHead>
                                <TableHead>Applicants</TableHead>
                                <TableHead>Deadline</TableHead>
                                <TableHead>Posted</TableHead>
                                <TableHead className="w-12"><span className="sr-only">Actions</span></TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {filteredJobs.map((job) => (
                                <TableRow key={job.id}>
                                    <TableCell className="min-w-64 px-5 py-4 font-medium text-foreground">{job.title}</TableCell>
                                    <TableCell>
                                        <Badge variant="outline" className={statusStyles[job.status]}>{job.status}</Badge>
                                    </TableCell>
                                    <TableCell className="min-w-28">
                                        <div className="text-sm">{job.type}</div>
                                        <div className="text-xs text-muted-foreground">{job.mode}</div>
                                    </TableCell>
                                    <TableCell className="min-w-40">
                                        <span className="flex items-center gap-1.5 text-sm text-muted-foreground">
                                            <MapPin aria-hidden="true" className="size-3.5 shrink-0" />
                                            {job.location}
                                        </span>
                                    </TableCell>
                                    <TableCell className="whitespace-nowrap">
                                        <span className="inline-flex items-center gap-1.5 text-sm tabular-nums">
                                            <UsersRound aria-hidden="true" className="size-3.5 text-muted-foreground" />
                                            {job.applicants} / {job.capacity}
                                        </span>
                                    </TableCell>
                                    <TableCell className="min-w-28 whitespace-nowrap text-sm text-muted-foreground">
                                        <span className="inline-flex items-center gap-1.5">
                                            <CalendarClock aria-hidden="true" className="size-3.5" />
                                            {job.deadline}
                                        </span>
                                    </TableCell>
                                    <TableCell className="min-w-28 whitespace-nowrap text-sm text-muted-foreground">{job.posted}</TableCell>
                                    <TableCell className="pr-4 text-right">
                                        <DropdownMenu>
                                            <DropdownMenuTrigger asChild>
                                                <Button variant="ghost" size="icon-sm" aria-label={`Actions for ${job.title}`}>
                                                    <MoreHorizontal aria-hidden="true" className="size-4" />
                                                </Button>
                                            </DropdownMenuTrigger>
                                            <DropdownMenuContent align="end">
                                                <DropdownMenuItem asChild>
                                                    <Link to={`/employer/jobs/create?job=${job.id}`}>
                                                        <Pencil aria-hidden="true" />
                                                        Edit
                                                    </Link>
                                                </DropdownMenuItem>
                                                <DropdownMenuItem
                                                    disabled={job.status === 'Closed'}
                                                    onSelect={() => updateJobListings((currentJobs) => currentJobs.map((currentJob) => (
                                                        currentJob.id === job.id ? { ...currentJob, status: 'Closed' } : currentJob
                                                    )))}
                                                >
                                                    <BriefcaseBusiness aria-hidden="true" />
                                                    Close
                                                </DropdownMenuItem>
                                                <DropdownMenuSeparator />
                                                <DropdownMenuItem
                                                    variant="destructive"
                                                    onSelect={() => updateJobListings((currentJobs) => currentJobs.filter((currentJob) => currentJob.id !== job.id))}
                                                >
                                                    <Trash2 aria-hidden="true" />
                                                    Delete
                                                </DropdownMenuItem>
                                            </DropdownMenuContent>
                                        </DropdownMenu>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </div>

                {filteredJobs.length === 0 && (
                    <div className="px-6 py-12 text-center">
                        <BriefcaseBusiness aria-hidden="true" className="mx-auto size-8 text-muted-foreground/60" />
                        <p className="mt-3 font-medium">No jobs found</p>
                        <p className="mt-1 text-sm text-muted-foreground">Try changing your search or status filter.</p>
                    </div>
                )}

                <div className="flex flex-col gap-2 border-t px-5 py-3 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
                    <span>Showing {filteredJobs.length} of {statusFilters.find((filter) => filter.value === activeFilter)?.count} jobs</span>
                    <span>Includes sample applicant totals for UI testing.</span>
                </div>
            </section>
        </section>
    )
}

export default EmployerJobs
