import { useMemo, useState } from 'react'
import { ChevronDown, ChevronLeft, ChevronRight, Download, Filter, UserCheck, Users, UserX, BriefcaseBusiness, Search, SlidersHorizontal } from 'lucide-react'
import { PageHeading, RoleBadge, StatCard, StatusBadge } from './AdminComponents'
import { users as initialUsers } from './adminData'

const PAGE_SIZE = 8

export default function UsersPage() {
    const [query, setQuery] = useState('')
    const [role, setRole] = useState('All Roles')
    const [status, setStatus] = useState('All Status')
    const [page, setPage] = useState(1)
    const rows = useMemo(() => initialUsers.filter((user) => {
        const matchesQuery = `${user.name} ${user.email} ${user.provider}`.toLowerCase().includes(query.toLowerCase())
        return matchesQuery && (role === 'All Roles' || user.role === role) && (status === 'All Status' || user.status === status)
    }), [query, role, status])
    const totalPages = Math.max(1, Math.ceil(rows.length / PAGE_SIZE))
    const pageRows = rows.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

    const handleFilter = (setter) => (event) => {
        setter(event.target.value)
        setPage(1)
    }

    return (
        <div className="mx-auto max-w-360">
            <PageHeading eyebrow="Platform administration" title="User Management" description="Manage and monitor all platform users." action={<button onClick={() => window.print()} className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 text-xs font-medium text-slate-700 shadow-sm transition hover:bg-slate-50"><Download size={15} />Export users</button>} />

            <div className="mb-7 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
                <StatCard label="Total users" value={initialUsers.length} icon={Users} tone="indigo" />
                <StatCard label="Job seekers" value={initialUsers.filter((user) => user.role === 'Job Seeker').length} icon={UserCheck} tone="teal" />
                <StatCard label="Employers" value={initialUsers.filter((user) => user.role === 'Employer').length} icon={BriefcaseBusiness} tone="violet" />
                <StatCard label="Suspended" value={initialUsers.filter((user) => user.status === 'Suspended').length} icon={UserX} tone="rose" />
            </div>

            <section className="overflow-hidden rounded-xl border border-slate-200/80 bg-white shadow-[0_2px_10px_rgba(15,23,42,0.025)]">
                <div className="flex flex-col gap-3 border-b border-slate-100 p-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
                    <div><h2 className="text-sm font-semibold text-slate-900">All users <span className="ml-1.5 rounded-md bg-slate-100 px-1.5 py-0.5 text-[10px] font-medium text-slate-500">{rows.length}</span></h2><p className="mt-1 text-[11px] text-slate-500">Review account roles and access status.</p></div>
                    <div className="flex flex-col gap-2 sm:flex-row">
                        <label className="relative flex h-9 min-w-0 items-center sm:w-48"><Search size={14} className="absolute left-3 text-slate-400" /><input value={query} onChange={handleFilter(setQuery)} placeholder="Search users..." className="h-full w-full rounded-lg border border-slate-200 bg-white pl-9 pr-3 text-xs outline-none transition placeholder:text-slate-400 focus:border-indigo-300 focus:ring-3 focus:ring-indigo-500/10" /></label>
                        <label className="relative"><SlidersHorizontal size={13} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" /><select aria-label="Filter by role" value={role} onChange={handleFilter(setRole)} className="h-9 w-full appearance-none rounded-lg border border-slate-200 bg-white pl-8 pr-8 text-xs text-slate-600 outline-none focus:border-indigo-300 sm:w-36"><option>All Roles</option><option>Admin</option><option>Job Seeker</option><option>Employer</option></select><ChevronDown size={13} className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400" /></label>
                        <label className="relative"><Filter size={13} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" /><select aria-label="Filter by status" value={status} onChange={handleFilter(setStatus)} className="h-9 w-full appearance-none rounded-lg border border-slate-200 bg-white pl-8 pr-8 text-xs text-slate-600 outline-none focus:border-indigo-300 sm:w-36"><option>All Status</option><option>Active</option><option>Suspended</option></select><ChevronDown size={13} className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400" /></label>
                    </div>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full min-w-190 border-collapse text-left">
                        <thead><tr className="bg-slate-50/80 text-[9px] font-semibold uppercase tracking-[0.12em] text-slate-500"><th className="w-14 px-5 py-3.5">#</th><th className="px-3 py-3.5">User</th><th className="px-3 py-3.5">Role</th><th className="px-3 py-3.5">Status</th><th className="px-3 py-3.5">Provider</th><th className="px-3 py-3.5">Joined</th><th className="w-10 px-4 py-3.5"><span className="sr-only">Actions</span></th></tr></thead>
                        <tbody className="divide-y divide-slate-100">
                            {pageRows.map((user, index) => <tr key={user.id} className="transition-colors hover:bg-slate-50/70"><td className="px-5 py-3.5 text-xs text-slate-400">{(page - 1) * PAGE_SIZE + index + 1}</td><td className="px-3 py-3"><div className="flex items-center gap-3"><div className={`flex size-9 shrink-0 items-center justify-center rounded-full text-[10px] font-semibold text-white ${user.color}`}>{user.initials}</div><div className="min-w-0"><p className="text-xs font-semibold text-slate-800">{user.name}</p><p className="mt-0.5 truncate text-[11px] text-slate-500">{user.email}</p></div></div></td><td className="px-3 py-3"><RoleBadge role={user.role} /></td><td className="px-3 py-3"><StatusBadge status={user.status} /></td><td className="px-3 py-3 text-xs text-slate-500">{user.provider}</td><td className="px-3 py-3 text-xs text-slate-500">{user.joined}</td><td className="px-4 py-3"><button aria-label={`More actions for ${user.name}`} className="rounded-md px-2 py-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700">···</button></td></tr>)}
                            {pageRows.length === 0 && <tr><td colSpan="7" className="px-5 py-14 text-center"><p className="text-sm font-medium text-slate-700">No users found</p><p className="mt-1 text-xs text-slate-500">Try changing your search or filters.</p></td></tr>}
                        </tbody>
                    </table>
                </div>
                <div className="flex flex-col gap-3 border-t border-slate-100 px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-5">
                    <p className="text-[11px] text-slate-500">Showing <span className="font-medium text-slate-700">{rows.length ? (page - 1) * PAGE_SIZE + 1 : 0}–{Math.min(page * PAGE_SIZE, rows.length)}</span> of <span className="font-medium text-slate-700">{rows.length}</span> users</p>
                    <div className="flex items-center gap-1.5 self-end sm:self-auto"><button disabled={page === 1} onClick={() => setPage((current) => current - 1)} className="flex h-8 items-center gap-1 rounded-md px-2 text-[11px] text-slate-500 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40"><ChevronLeft size={14} />Previous</button><span className="flex size-7 items-center justify-center rounded-md bg-slate-900 text-[11px] font-medium text-white">{page}</span><button disabled={page >= totalPages} onClick={() => setPage((current) => current + 1)} className="flex h-8 items-center gap-1 rounded-md px-2 text-[11px] text-slate-500 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40">Next<ChevronRight size={14} /></button></div>
                </div>
            </section>
        </div>
    )
}
