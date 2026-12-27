import { useState } from 'react'
import {
    ArrowRight,
    Bot,
    ClipboardList,
    Eye,
    MailCheck,
    MoreVertical,
    RefreshCw,
    Star,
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
import { applications as dummyApplications } from '../../user/Applications/dummyApplications'

const statusStyles = {
    PENDING: 'bg-amber-50 text-amber-700 ring-amber-600/20',
    REVIEWING: 'bg-blue-50 text-blue-700 ring-blue-600/20',
    SHORTLISTED: 'bg-emerald-50 text-emerald-700 ring-emerald-600/20',
    HIRED: 'bg-green-50 text-green-700 ring-green-600/20',
    REJECTED: 'bg-red-50 text-red-700 ring-red-600/20',
}

const formatDate = (date) => {
    if (!date) return '—'

    return new Intl.DateTimeFormat('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
    }).format(new Date(date))
}

const getInitials = (name = '') =>
    name
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map((part) => part[0])
        .join('')
        .toUpperCase() || '?'

const ApplicationTableRow = ({ application, isFullMode, starredIds, unreadIds, onStarChange, onReadChange }) => {
    const [localStarred, setLocalStarred] = useState(Boolean(application.isStarred))
    const [localRead, setLocalRead] = useState(false)
    const isStarred = starredIds ? starredIds.has(application.id) : localStarred
    const isRead = unreadIds ? !unreadIds.has(application.id) : localRead
    const [status, setStatus] = useState(application.status ?? 'PENDING')
    const candidate = application.candidate ?? {}
    const job = application.job ?? {}
    const aiScore = application.screening?.overallScore
    const scoreColor = aiScore >= 75 ? '#16a34a' : aiScore >= 40 ? '#d97706' : '#dc2626'
    const toggleStar = () => {
        const nextValue = !isStarred
        setLocalStarred(nextValue)
        onStarChange?.(application.id, nextValue)
    }
    const toggleRead = () => {
        const nextValue = !isRead
        setLocalRead(nextValue)
        onReadChange?.(application.id, nextValue)
    }

    return (
        <TableRow>
            {isFullMode && (
                <TableCell className="w-12 pl-4 pr-0">
                    <Button
                        type="button"
                        variant="ghost"
                        size="icon-sm"
                        aria-label={isStarred ? 'Remove from starred applications' : 'Star application'}
                        aria-pressed={isStarred}
                        onClick={toggleStar}
                        className={isStarred ? 'text-amber-500 hover:text-amber-600' : 'text-muted-foreground'}
                    >
                        <Star aria-hidden="true" className={isStarred ? 'size-4 fill-current' : 'size-4'} />
                    </Button>
                </TableCell>
            )}
            <TableCell className={`min-w-52 px-5 py-3 ${isRead ? '' : 'font-medium'}`}>
                <div className="flex items-center gap-3">
                    {candidate.profileImage ? (
                        <img
                            src={candidate.profileImage}
                            alt=""
                            className="size-9 rounded-full object-cover"
                        />
                    ) : (
                        <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-slate-900 text-xs font-semibold text-white">
                            {getInitials(candidate.fullName)}
                        </span>
                    )}
                    <div className="min-w-0">
                        <p className="truncate font-medium text-foreground">
                            {candidate.fullName || 'Unknown candidate'}
                        </p>
                        <p className="truncate text-xs text-muted-foreground">
                            {candidate.email || 'No email provided'}
                        </p>
                    </div>
                </div>
            </TableCell>
            <TableCell className="min-w-48">
                <div>
                    <p className="font-medium text-foreground">{job.title || 'Untitled position'}</p>
                    <p className="text-xs text-muted-foreground">
                        {[job.city, job.state, job.country].filter(Boolean).join(', ') || 'Location not specified'}
                    </p>
                </div>
            </TableCell>
            <TableCell>
                <Badge
                    variant="secondary"
                    className={`ring-1 ring-inset ${statusStyles[status] || 'bg-slate-100 text-slate-700 ring-slate-600/20'}`}
                >
                    {status.replaceAll('_', ' ').toLowerCase().replace(/\b\w/g, (letter) => letter.toUpperCase())}
                </Badge>
            </TableCell>
            <TableCell>
                {typeof aiScore === 'number' && Number.isFinite(aiScore) ? (
                    <div
                        role="img"
                        aria-label={`AI score: ${aiScore}%`}
                        className="flex size-10 items-center justify-center rounded-full p-0.75"
                        style={{
                            background: `conic-gradient(${scoreColor} ${Math.min(Math.max(aiScore, 0), 100)}%, var(--border) 0)`,
                        }}
                    >
                        <span className="flex size-full items-center justify-center rounded-full bg-card text-[11px] font-semibold tabular-nums text-foreground">
                            {aiScore}%
                        </span>
                    </div>
                ) : (
                    <span className="text-muted-foreground" title="No AI screening score available">—</span>
                )}
            </TableCell>
            <TableCell className="whitespace-nowrap text-muted-foreground">
                {formatDate(application.appliedAt)}
            </TableCell>
            <TableCell className="px-5 text-right">
                {isFullMode ? (
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button
                                type="button"
                                variant="ghost"
                                size="icon-sm"
                                aria-label={`Actions for ${candidate.fullName || 'application'}`}
                            >
                                <MoreVertical aria-hidden="true" className="size-4" />
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-52">
                            <DropdownMenuItem asChild>
                                <Link to={`/employer/applications?application=${application.id}`}>
                                    <Eye />
                                    View Details
                                </Link>
                            </DropdownMenuItem>
                            <DropdownMenuItem onSelect={() => setStatus('REVIEWING')}>
                                <RefreshCw />
                                Update Status
                            </DropdownMenuItem>
                            <DropdownMenuItem asChild>
                                <Link to="/employer/ai-screening">
                                    <Bot />
                                    View AI Screening
                                </Link>
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                                <ClipboardList />
                                Summarize Notes
                            </DropdownMenuItem>
                            <DropdownMenuItem onSelect={toggleStar}>
                                <Star className={isStarred ? 'fill-current text-amber-500' : ''} />
                                {isStarred ? 'Unstar Candidate' : 'Star Candidate'}
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem onSelect={toggleRead}>
                                <MailCheck />
                                {isRead ? 'Mark as Unread' : 'Mark as Read'}
                            </DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                ) : (
                    <Button asChild variant="ghost" size="sm" className="text-primary">
                        <Link to={`/employer/applications?application=${application.id}`}>
                            Review
                            <ArrowRight aria-hidden="true" className="size-4" />
                        </Link>
                    </Button>
                )}
            </TableCell>
        </TableRow>
    )
}

const ApplicationTable = ({ applications = dummyApplications, isFullMode, starredIds, unreadIds, onStarChange, onReadChange }) => {
    if (applications.length === 0) {
        return (
            <div className="rounded-lg border border-dashed px-6 py-12 text-center">
                <p className="font-medium">No applications yet</p>
                <p className="mt-1 text-sm text-muted-foreground">
                    Applications will appear here when candidates apply to your jobs.
                </p>
            </div>
        )
    }

    return (
        <div className="overflow-hidden rounded-xl border bg-card">
            <Table>
                <TableHeader className="bg-muted/40">
                    <TableRow className="hover:bg-transparent">
                        {isFullMode && <TableHead className="w-12 pl-4 pr-0"><span className="sr-only">Star</span></TableHead>}
                        <TableHead className="px-5">Candidate</TableHead>
                        <TableHead>Job Position</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>AI Score</TableHead>
                        <TableHead>Applied</TableHead>
                        <TableHead className="px-5 text-right">Action</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {applications.map((application) => (
                        <ApplicationTableRow
                            key={application.id}
                            application={application}
                            isFullMode={isFullMode}
                            starredIds={starredIds}
                            unreadIds={unreadIds}
                            onStarChange={onStarChange}
                            onReadChange={onReadChange}
                        />
                    ))}
                </TableBody>
            </Table>
        </div>
    )
}

export default ApplicationTable
