import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
    ArrowRight,
    BriefcaseBusiness,
    CalendarDays,
    MapPin,
    Search,
    Sparkles,
    UsersRound,
} from 'lucide-react'
import { Badge } from '../../../components/ui/badge'
import { Button } from '../../../components/ui/button'
import { Card, CardContent } from '../../../components/ui/card'
import { Input } from '../../../components/ui/input'
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '../../../components/ui/select'
import { applications } from '../../user/Applications/dummyApplications'

const employerId = 1

const employerApplications = applications.filter((application) => Number(application.employerId) === employerId)

const getCandidateDirectory = () => {
    const byCandidate = new Map()

    employerApplications.forEach((application) => {
        const candidateId = application.candidate?.id ?? application.id
        const existing = byCandidate.get(candidateId)
        const currentScore = application.screening?.overallScore ?? -1
        const existingScore = existing?.screening?.overallScore ?? -1

        if (!existing || currentScore > existingScore) {
            byCandidate.set(candidateId, application)
        }
    })

    return [...byCandidate.values()].sort((first, second) => (
        (second.screening?.overallScore ?? -1) - (first.screening?.overallScore ?? -1)
    ))
}

const candidateDirectory = getCandidateDirectory()

const getInitials = (name = '') => name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase() || '?'

const formatDate = (value) => {
    if (!value) return '—'
    const date = new Date(value)
    if (Number.isNaN(date.getTime())) return '—'
    return new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric' }).format(date)
}

const formatStatus = (status = 'PENDING') => status
    .toLowerCase()
    .split('_')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ')

const statusStyles = {
    PENDING: 'border-amber-200 bg-amber-50 text-amber-700',
    REVIEWING: 'border-blue-200 bg-blue-50 text-blue-700',
    SHORTLISTED: 'border-emerald-200 bg-emerald-50 text-emerald-700',
    INTERVIEW_SCHEDULED: 'border-violet-200 bg-violet-50 text-violet-700',
    HIRED: 'border-green-200 bg-green-50 text-green-700',
    REJECTED: 'border-rose-200 bg-rose-50 text-rose-700',
}

const getScoreStyle = (score) => {
    if (score >= 75) return 'text-emerald-700 bg-emerald-50'
    if (score >= 40) return 'text-amber-700 bg-amber-50'
    return 'text-rose-700 bg-rose-50'
}

const SummaryCard = ({ title, value, detail, icon: Icon, iconClass }) => (
    <Card>
        <CardContent className="flex min-h-24 flex-row items-center justify-between gap-3 p-4">
            <div>
                <p className="text-sm text-muted-foreground">{title}</p>
                <p className="mt-0.5 text-2xl font-bold tracking-tight tabular-nums">{value}</p>
                <p className="mt-0.5 text-xs text-muted-foreground">{detail}</p>
            </div>
            <span className={`flex size-10 shrink-0 items-center justify-center rounded-lg ${iconClass}`}>
                <Icon aria-hidden="true" className="size-5" />
            </span>
        </CardContent>
    </Card>
)

const CandidateCard = ({ application }) => {
    const candidate = application.candidate ?? {}
    const score = application.screening?.overallScore
    const location = [application.job?.city, application.job?.state].filter(Boolean).join(', ')

    return (
        <Card className="transition-shadow hover:shadow-md">
            <CardContent className="gap-4 p-4 sm:p-5">
                <div className="flex items-start gap-3">
                    {candidate.profileImage ? (
                        <img src={candidate.profileImage} alt="" className="size-11 shrink-0 rounded-full object-cover" />
                    ) : (
                        <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-slate-900 text-xs font-semibold text-white">
                            {getInitials(candidate.fullName)}
                        </span>
                    )}
                    <div className="min-w-0 flex-1">
                        <h2 className="truncate font-semibold">{candidate.fullName || 'Unknown candidate'}</h2>
                        <p className="truncate text-sm text-muted-foreground">{candidate.email || 'Email not provided'}</p>
                    </div>
                    {typeof score === 'number' ? (
                        <span className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold tabular-nums ${getScoreStyle(score)}`}>
                            <Sparkles aria-hidden="true" className="size-3.5" />{score}%
                        </span>
                    ) : (
                        <Badge variant="secondary">Not screened</Badge>
                    )}
                </div>

                <div className="space-y-2 border-t pt-3 text-sm">
                    <div className="flex items-start gap-2">
                        <BriefcaseBusiness aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
                        <span className="min-w-0">
                            <span className="block truncate font-medium">{application.job?.title || 'Job not specified'}</span>
                            <span className="block text-xs text-muted-foreground">Applied {formatDate(application.appliedAt)}</span>
                        </span>
                    </div>
                    {location && (
                        <p className="flex items-center gap-2 text-xs text-muted-foreground">
                            <MapPin aria-hidden="true" className="size-4 shrink-0" />{location}
                        </p>
                    )}
                </div>

                <div className="flex items-center justify-between gap-3 border-t pt-3">
                    <Badge variant="outline" className={statusStyles[application.status] || 'border-slate-200 bg-slate-50 text-slate-700'}>
                        {formatStatus(application.status)}
                    </Badge>
                    <Button asChild variant="ghost" size="sm" className="text-primary">
                        <Link to={`/employer/applications?application=${application.id}`}>
                            Review <ArrowRight aria-hidden="true" className="size-4" />
                        </Link>
                    </Button>
                </div>
            </CardContent>
        </Card>
    )
}

const EmployerCandidates = () => {
    const [search, setSearch] = useState('')
    const [jobFilter, setJobFilter] = useState('ALL')
    const [statusFilter, setStatusFilter] = useState('ALL')
    const [scoreFilter, setScoreFilter] = useState('ALL')

    const jobs = useMemo(() => {
        const uniqueJobs = new Map()
        employerApplications.forEach(({ job }) => {
            if (job?.id) uniqueJobs.set(String(job.id), job.title)
        })
        return [...uniqueJobs.entries()]
    }, [])

    const statuses = useMemo(() => [...new Set(employerApplications.map(({ status }) => status).filter(Boolean))], [])

    const filteredCandidates = useMemo(() => {
        const query = search.trim().toLowerCase()

        return candidateDirectory.filter((application) => {
            const candidate = application.candidate ?? {}
            const score = application.screening?.overallScore
            const searchableText = `${candidate.fullName ?? ''} ${candidate.email ?? ''} ${application.job?.title ?? ''}`.toLowerCase()
            const matchesSearch = !query || searchableText.includes(query)
            const matchesJob = jobFilter === 'ALL' || String(application.job?.id) === jobFilter
            const matchesStatus = statusFilter === 'ALL' || application.status === statusFilter
            const matchesScore = scoreFilter === 'ALL'
                || (scoreFilter === 'HIGH' && score >= 75)
                || (scoreFilter === 'MEDIUM' && score >= 40 && score < 75)
                || (scoreFilter === 'LOW' && typeof score === 'number' && score < 40)
                || (scoreFilter === 'NONE' && typeof score !== 'number')

            return matchesSearch && matchesJob && matchesStatus && matchesScore
        })
    }, [jobFilter, scoreFilter, search, statusFilter])

    const averageScore = candidateDirectory.length
        ? Math.round(candidateDirectory.reduce((sum, application) => sum + (application.screening?.overallScore ?? 0), 0) / candidateDirectory.length)
        : 0
    const activeCandidates = candidateDirectory.filter((application) => !['HIRED', 'REJECTED'].includes(application.status)).length
    const highMatchCount = candidateDirectory.filter((application) => application.screening?.overallScore >= 75).length
    const summary = [
        { title: 'Total Candidates', value: candidateDirectory.length, detail: 'unique applicants', icon: UsersRound, iconClass: 'bg-blue-50 text-blue-700' },
        { title: 'In Hiring Pipeline', value: activeCandidates, detail: 'awaiting next step', icon: BriefcaseBusiness, iconClass: 'bg-violet-50 text-violet-700' },
        { title: 'High AI Match', value: highMatchCount, detail: 'score 75% or higher', icon: Sparkles, iconClass: 'bg-emerald-50 text-emerald-700' },
        { title: 'Average AI Score', value: `${averageScore}%`, detail: 'across candidates', icon: CalendarDays, iconClass: 'bg-amber-50 text-amber-700' },
    ]

    return (
        <main className="space-y-6" aria-labelledby="candidates-heading">
            <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                    <h1 id="candidates-heading" className="text-2xl font-bold tracking-tight sm:text-3xl">Candidates</h1>
                    <p className="mt-1 text-sm text-muted-foreground">Discover and manage candidates who have applied to your jobs.</p>
                </div>
                <Button asChild variant="outline" className="w-full sm:w-auto">
                    <Link to="/employer/applications">View Applications <ArrowRight aria-hidden="true" className="size-4" /></Link>
                </Button>
            </header>

            <section aria-label="Candidate summary" className="grid gap-4 sm:grid-cols-2 2xl:grid-cols-4">
                {summary.map((item) => <SummaryCard key={item.title} {...item} />)}
            </section>

            <Card>
                <CardContent className="gap-4 p-4 sm:p-5">
                    <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-[minmax(220px,1fr)_repeat(3,minmax(150px,0.35fr))]">
                        <div className="relative">
                            <Search aria-hidden="true" className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                            <Input
                                value={search}
                                onChange={(event) => setSearch(event.target.value)}
                                placeholder="Search name, email, or job..."
                                aria-label="Search candidates"
                                className="pl-9"
                            />
                        </div>
                        <Select value={jobFilter} onValueChange={setJobFilter}>
                            <SelectTrigger aria-label="Filter candidates by job" className="w-full">
                                <BriefcaseBusiness aria-hidden="true" className="size-4 text-muted-foreground" />
                                <SelectValue placeholder="All jobs" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="ALL">All jobs</SelectItem>
                                {jobs.map(([id, title]) => <SelectItem key={id} value={id}>{title}</SelectItem>)}
                            </SelectContent>
                        </Select>
                        <Select value={statusFilter} onValueChange={setStatusFilter}>
                            <SelectTrigger aria-label="Filter candidates by application status" className="w-full">
                                <SelectValue placeholder="All statuses" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="ALL">All statuses</SelectItem>
                                {statuses.map((status) => <SelectItem key={status} value={status}>{formatStatus(status)}</SelectItem>)}
                            </SelectContent>
                        </Select>
                        <Select value={scoreFilter} onValueChange={setScoreFilter}>
                            <SelectTrigger aria-label="Filter candidates by AI score" className="w-full">
                                <Sparkles aria-hidden="true" className="size-4 text-muted-foreground" />
                                <SelectValue placeholder="Any AI score" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="ALL">Any AI score</SelectItem>
                                <SelectItem value="HIGH">High · 75%+</SelectItem>
                                <SelectItem value="MEDIUM">Medium · 40–74%</SelectItem>
                                <SelectItem value="LOW">Low · under 40%</SelectItem>
                                <SelectItem value="NONE">Not screened</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>

                    <div className="flex items-center justify-between border-t pt-3 text-sm">
                        <p className="font-medium">Candidate Directory <span className="ml-1 text-muted-foreground">({filteredCandidates.length})</span></p>
                        <p className="text-xs text-muted-foreground">Sorted by AI match</p>
                    </div>

                    {filteredCandidates.length ? (
                        <section className="grid gap-3 md:grid-cols-2 2xl:grid-cols-3" aria-label="Candidate results">
                            {filteredCandidates.map((application) => (
                                <CandidateCard key={application.id} application={application} />
                            ))}
                        </section>
                    ) : (
                        <div className="rounded-lg border border-dashed px-6 py-12 text-center">
                            <UsersRound aria-hidden="true" className="mx-auto size-8 text-muted-foreground/50" />
                            <p className="mt-3 font-medium">No candidates found</p>
                            <p className="mt-1 text-sm text-muted-foreground">Try changing your search or filters.</p>
                        </div>
                    )}
                </CardContent>
            </Card>
        </main>
    )
}

export default EmployerCandidates
