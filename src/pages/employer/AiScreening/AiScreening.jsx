import { Link } from 'react-router-dom'
import {
    ArrowRight,
    BrainCircuit,
    Check,
    CircleHelp,
    Sparkles,
    Target,
    UsersRound,
} from 'lucide-react'
import { Badge } from '../../../components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '../../../components/ui/card'
import { applications } from '../../user/Applications/dummyApplications'

const employerId = 1

const employerApplications = applications.filter((application) => Number(application.employerId) === employerId)

const screeningApplications = [
    ...employerApplications,
    {
        ...employerApplications[0],
        id: 16,
        candidate: {
            ...employerApplications[0]?.candidate,
            id: 169,
            fullName: 'Pablo Panday',
            email: 'pablo.panday@example.com',
            profileImage: null,
        },
        status: 'PENDING',
        appliedAt: '2026-12-26T09:00:00.000000',
        screening: {
            overallScore: 32,
            skillsMatchScore: 35,
            experienceMatchScore: 30,
            educationMatchScore: 40,
            shortlistStatus: 'LOW_MATCH',
            summary: 'Some relevant experience, but several of the role’s core skills are not demonstrated yet.',
            matchedSkills: ['JavaScript', 'HTML'],
            missingSkills: ['React', 'Node.js', 'Testing'],
            strengths: ['Relevant coursework', 'Enthusiasm for learning'],
        },
    },
]

const breakdownGroups = [
    { label: 'Auto Shortlisted', color: '#10b981', matches: (score) => score >= 90 },
    { label: 'Review Recommended', color: '#3b82f6', matches: (score) => score >= 75 && score < 90 },
    { label: 'Pending Review', color: '#f59e0b', matches: (score) => score >= 40 && score < 75 },
    { label: 'Low Match', color: '#ef4444', matches: (score) => score < 40 },
    { label: 'Not Screened', color: '#94a3b8', matches: (score) => typeof score !== 'number' },
]

const getScore = (application) => application.screening?.overallScore

const getInitials = (name = '') => name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase() || '?'

const formatDate = (value) => {
    if (!value) return 'Date not provided'
    return new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric' }).format(new Date(value))
}

const MetricCard = ({ title, value, detail, icon: Icon, iconClass }) => (
    <Card className="min-w-0">
        <CardContent className="flex min-h-24 flex-row items-center justify-between gap-3 p-4 sm:p-5">
            <div className="min-w-0">
                <p className="text-sm text-muted-foreground">{title}</p>
                <p className="mt-1 text-3xl font-bold tabular-nums tracking-tight">{value}</p>
                <p className="mt-1 text-xs text-muted-foreground">{detail}</p>
            </div>
            <span className={`flex size-10 shrink-0 items-center justify-center rounded-lg ${iconClass}`}>
                <Icon aria-hidden="true" className="size-5" />
            </span>
        </CardContent>
    </Card>
)

const ScoreRing = ({ score, color }) => (
    <div
        role="img"
        aria-label={`AI match score ${score}%`}
        className="flex size-10 items-center justify-center rounded-full p-0.75"
        style={{ background: `conic-gradient(${color} ${score}%, #e2e8f0 0)` }}
    >
        <span className="flex size-full items-center justify-center rounded-full bg-card text-[10px] font-semibold tabular-nums">
            {score}%
        </span>
    </div>
)

const CandidateRow = ({ application, scoreColor }) => {
    const name = application.candidate?.fullName || 'Unknown candidate'
    const score = getScore(application) ?? 0

    return (
        <Link
            to={`/employer/applications?application=${application.id}`}
            className="flex items-center gap-3 rounded-lg p-2 transition-colors hover:bg-muted/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
            {application.candidate?.profileImage ? (
                <img src={application.candidate.profileImage} alt="" className="size-9 rounded-full object-cover" />
            ) : (
                <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-slate-900 text-[11px] font-semibold text-white">
                    {getInitials(name)}
                </span>
            )}
            <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-semibold">{name}</span>
                <span className="block truncate text-xs text-muted-foreground">{application.job?.title || 'Job not specified'}</span>
            </span>
            <ScoreRing score={score} color={scoreColor} />
        </Link>
    )
}

const ScreeningBreakdown = ({ groups, total }) => {
    const visibleGroups = groups.filter((group) => group.count > 0)
    let offset = 0

    return (
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-center lg:justify-start">
            <div className="relative mx-auto size-44 shrink-0 sm:mx-0">
                <svg viewBox="0 0 120 120" className="size-full -rotate-90" role="img" aria-label={`Screening breakdown for ${total} applications`}>
                    <circle cx="60" cy="60" r="46" fill="none" stroke="currentColor" strokeWidth="16" className="text-muted/70" />
                    {visibleGroups.map((group) => {
                        const fraction = total ? group.count / total : 0
                        const dashOffset = -offset
                        offset += fraction * 100
                        return (
                            <circle
                                key={group.label}
                                cx="60"
                                cy="60"
                                r="46"
                                fill="none"
                                stroke={group.color}
                                strokeWidth="16"
                                strokeDasharray={`${fraction * 100} ${100 - fraction * 100}`}
                                strokeDashoffset={dashOffset}
                                pathLength="100"
                            />
                        )
                    })}
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-2xl font-bold tabular-nums">{total}</span>
                    <span className="text-xs text-muted-foreground">Total</span>
                </div>
            </div>
            <ul className="w-full space-y-3">
                {groups.map((group) => (
                    <li key={group.label} className="grid grid-cols-[minmax(0,1fr)_2.5rem_3rem] items-center gap-3 text-xs">
                        <span className="flex min-w-0 items-center gap-2">
                            <span aria-hidden="true" className="size-2.5 shrink-0 rounded-full" style={{ backgroundColor: group.color }} />
                            <span className="truncate text-muted-foreground">{group.label}</span>
                        </span>
                        <span className="text-right font-medium tabular-nums">{group.count}</span>
                        <span className="text-right text-muted-foreground tabular-nums">{total ? Math.round((group.count / total) * 100) : 0}%</span>
                    </li>
                ))}
            </ul>
        </div>
    )
}

const ScreeningCoverage = ({ screenedCount, pendingCount, total }) => {
    const percentage = total ? Math.round((screenedCount / total) * 100) : 0

    return (
        <div className="grid items-center gap-5 sm:grid-cols-[1fr_auto]">
            <div className="mx-auto flex size-32 items-center justify-center rounded-full p-2 sm:mx-0" style={{ background: `conic-gradient(#16a34a ${percentage}%, #e2e8f0 0)` }}>
                <div className="flex size-full flex-col items-center justify-center rounded-full bg-card">
                    <span className="text-2xl font-bold text-emerald-700">{percentage}%</span>
                    <span className="text-xs text-muted-foreground">Screened</span>
                </div>
            </div>
            <div className="min-w-36 space-y-3 text-xs">
                <div className="flex items-center justify-between gap-5">
                    <span className="flex items-center gap-2 text-muted-foreground"><span className="size-2 rounded-full bg-emerald-500" />Screened</span>
                    <span className="font-semibold tabular-nums">{screenedCount}</span>
                </div>
                <div className="flex items-center justify-between gap-5">
                    <span className="flex items-center gap-2 text-muted-foreground"><span className="size-2 rounded-full bg-slate-300" />Pending</span>
                    <span className="font-semibold tabular-nums">{pendingCount}</span>
                </div>
                <div className="flex items-center justify-between gap-5 border-t pt-3">
                    <span className="text-muted-foreground">Total</span>
                    <span className="font-semibold tabular-nums">{total}</span>
                </div>
            </div>
        </div>
    )
}

const AiScreening = () => {
    const screenedApplications = screeningApplications.filter((application) => typeof getScore(application) === 'number')
    const todayKey = new Date().toDateString()
    const applicationsToday = screeningApplications.filter((application) => new Date(application.appliedAt).toDateString() === todayKey)
    const screenedToday = screenedApplications.filter((application) => new Date(application.appliedAt).toDateString() === todayKey)
    const groups = breakdownGroups.map((group) => ({
        ...group,
        count: screenedApplications.filter((application) => group.matches(getScore(application))).length,
    }))
    const autoShortlisted = screenedApplications
        .filter((application) => getScore(application) >= 90)
        .sort((first, second) => getScore(second) - getScore(first))
    const needsReview = screenedApplications
        .filter((application) => getScore(application) >= 75 && getScore(application) < 90)
        .sort((first, second) => getScore(second) - getScore(first))
    const screenedCount = screenedApplications.length
    const pendingCount = screeningApplications.length - screenedCount

    const metrics = [
        { title: 'Applications Today', value: applicationsToday.length, detail: 'received today', icon: UsersRound, iconClass: 'bg-slate-100 text-slate-700' },
        { title: 'Screened Today', value: screenedToday.length, detail: `of ${applicationsToday.length} today`, icon: BrainCircuit, iconClass: 'bg-violet-100 text-violet-700' },
        { title: 'Auto-Shortlisted', value: autoShortlisted.length, detail: 'score ≥ 90', icon: Sparkles, iconClass: 'bg-emerald-100 text-emerald-700' },
        { title: 'Needs Review', value: needsReview.length, detail: 'flagged by AI', icon: Target, iconClass: 'bg-amber-100 text-amber-700' },
    ]

    return (
        <main className="space-y-6" aria-labelledby="ai-screening-title">
            <header className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div>
                    <div className="flex items-center gap-2">
                        <BrainCircuit aria-hidden="true" className="size-5 text-violet-600" />
                        <h1 id="ai-screening-title" className="text-2xl font-bold tracking-tight sm:text-3xl">AI Screening Dashboard</h1>
                    </div>
                    <p className="mt-1 text-sm text-muted-foreground">Real-time insights from automated candidate screening</p>
                </div>
                <Badge variant="outline" className="w-fit gap-1.5 border-emerald-200 bg-emerald-50 text-emerald-700">
                    <span className="size-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
                    AI Active
                </Badge>
            </header>

            <section aria-label="AI screening metrics" className="grid gap-4 sm:grid-cols-2 2xl:grid-cols-4">
                {metrics.map((metric) => <MetricCard key={metric.title} {...metric} />)}
            </section>

            <section className="grid gap-5 xl:grid-cols-[minmax(0,1.55fr)_minmax(300px,0.9fr)]" aria-label="Screening analytics">
                <Card>
                    <CardHeader>
                        <CardTitle className="text-base">Screening Breakdown</CardTitle>
                        <p className="text-xs text-muted-foreground">Distribution across {screenedCount} screened applications</p>
                    </CardHeader>
                    <CardContent className="pb-5">
                        <ScreeningBreakdown groups={groups} total={screenedCount} />
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle className="text-base">Screening Coverage</CardTitle>
                        <p className="text-xs text-muted-foreground">Percentage of applications AI-screened</p>
                    </CardHeader>
                    <CardContent className="pb-5">
                        <ScreeningCoverage screenedCount={screenedCount} pendingCount={pendingCount} total={screeningApplications.length} />
                    </CardContent>
                </Card>
            </section>

            <section className="grid gap-5 lg:grid-cols-2" aria-label="Candidate screening results">
                <Card>
                    <CardHeader className="grid-cols-[1fr_auto]">
                        <div>
                            <CardTitle className="flex items-center gap-2 text-base">
                                <Sparkles aria-hidden="true" className="size-4 text-emerald-600" />
                                Auto-Shortlisted
                            </CardTitle>
                            <p className="mt-1 text-xs text-muted-foreground">Top candidates matching 90%+ of job requirements</p>
                        </div>
                        <Badge variant="outline" className="h-fit text-emerald-700">{autoShortlisted.length} total</Badge>
                    </CardHeader>
                    <CardContent className="min-h-36 justify-center">
                        {autoShortlisted.length ? (
                            <div className="space-y-1">
                                {autoShortlisted.map((application) => <CandidateRow key={application.id} application={application} scoreColor="#10b981" />)}
                            </div>
                        ) : (
                            <div className="flex flex-col items-center justify-center py-6 text-center">
                                <Sparkles aria-hidden="true" className="size-6 text-muted-foreground/50" />
                                <p className="mt-2 text-sm text-muted-foreground">No auto-shortlisted candidates yet.</p>
                            </div>
                        )}
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="grid-cols-[1fr_auto]">
                        <div>
                            <CardTitle className="flex items-center gap-2 text-base">
                                <CircleHelp aria-hidden="true" className="size-4 text-blue-600" />
                                Needs Your Review
                            </CardTitle>
                            <p className="mt-1 text-xs text-muted-foreground">Potential candidates flagged for a closer look</p>
                        </div>
                        <Badge variant="outline" className="h-fit text-blue-700">{needsReview.length} total</Badge>
                    </CardHeader>
                    <CardContent className="min-h-36">
                        {needsReview.length ? (
                            <div className="space-y-1">
                                {needsReview.map((application) => <CandidateRow key={application.id} application={application} scoreColor="#3b82f6" />)}
                            </div>
                        ) : (
                            <div className="flex flex-col items-center justify-center py-6 text-center">
                                <Check aria-hidden="true" className="size-6 text-emerald-500" />
                                <p className="mt-2 text-sm text-muted-foreground">No candidates are waiting for review.</p>
                            </div>
                        )}
                    </CardContent>
                </Card>
            </section>

            <div className="flex justify-end">
                <Link to="/employer/applications" className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline">
                    View all applications <ArrowRight aria-hidden="true" className="size-4" />
                </Link>
            </div>
        </main>
    )
}

export default AiScreening
