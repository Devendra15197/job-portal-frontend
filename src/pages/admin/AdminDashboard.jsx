import { ArrowRight, BriefcaseBusiness, Building2, Clock3, Users, UserCheck, UserPlus } from 'lucide-react'
import { Link } from 'react-router-dom'
import { PageHeading, StatusBadge, StatCard } from './AdminComponents'
import { companies, users } from './adminData'

const activity = [
    { title: 'New employer account created', detail: 'Raam · Employer', time: '12 minutes ago', type: 'user' },
    { title: 'Company submitted for review', detail: 'Atlas Finance', time: '48 minutes ago', type: 'company' },
    { title: 'New job seeker joined', detail: 'Aditya Gohil', time: '2 hours ago', type: 'user' },
    { title: 'Job listing published', detail: 'Senior Product Designer', time: '3 hours ago', type: 'job' },
]
const weeklyActivity = [28, 43, 36, 62, 51, 78, 58]

export default function AdminDashboard() {
    return (
        <div className="mx-auto max-w-360">
            <PageHeading eyebrow="Platform overview" title="Dashboard" description="A snapshot of what's happening across your hiring platform." action={<Link to="/admin/users" className="inline-flex h-10 items-center gap-2 rounded-lg bg-slate-900 px-3.5 text-xs font-medium text-white shadow-sm transition hover:bg-slate-700">Manage users<ArrowRight size={15} /></Link>} />
            <div className="mb-7 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
                <StatCard label="Total users" value={users.length} icon={Users} tone="indigo" trend="12%" />
                <StatCard label="Active job seekers" value={users.filter((user) => user.role === 'Job Seeker').length} icon={UserCheck} tone="teal" trend="8%" />
                <StatCard label="Employer accounts" value={users.filter((user) => user.role === 'Employer').length} icon={Building2} tone="violet" trend="4%" />
                <StatCard label="Open jobs" value="128" icon={BriefcaseBusiness} tone="amber" trend="16%" />
            </div>
            <div className="grid gap-5 xl:grid-cols-[1.55fr_1fr]">
                <section className="rounded-xl border border-slate-200/80 bg-white p-5 shadow-[0_2px_10px_rgba(15,23,42,0.025)] sm:p-6">
                    <div className="flex items-start justify-between"><div><h2 className="text-sm font-semibold text-slate-900">Platform activity</h2><p className="mt-1 text-xs text-slate-500">New account registrations this week</p></div><span className="rounded-lg border border-slate-200 px-2.5 py-1.5 text-[10px] font-medium text-slate-500">This week</span></div>
                    <div className="mt-8 flex h-48 items-end gap-3 border-b border-slate-100 px-1 sm:gap-5">{weeklyActivity.map((height, index) => <div key={index} className="flex h-full flex-1 flex-col items-center justify-end gap-2"><span className="text-[10px] text-slate-400">{height}</span><div className={`w-full max-w-10 rounded-t-md ${index === 5 ? 'bg-indigo-500' : 'bg-indigo-100'}`} style={{ height: `${height * 1.55}px` }} /><span className="pb-2 text-[10px] text-slate-400">{['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][index]}</span></div>)}</div>
                    <div className="mt-4 flex items-center gap-2 text-[11px] text-slate-500"><span className="size-2 rounded-sm bg-indigo-500" />Registered accounts</div>
                </section>
                <section className="rounded-xl border border-slate-200/80 bg-white p-5 shadow-[0_2px_10px_rgba(15,23,42,0.025)] sm:p-6">
                    <div className="flex items-start justify-between"><div><h2 className="text-sm font-semibold text-slate-900">Recent activity</h2><p className="mt-1 text-xs text-slate-500">Latest updates across the platform</p></div><Clock3 size={16} className="text-slate-400" /></div>
                    <div className="mt-5 divide-y divide-slate-100">{activity.map((item) => { const Icon = item.type === 'company' ? Building2 : item.type === 'job' ? BriefcaseBusiness : UserPlus; return <div key={item.title} className="flex gap-3 py-3.5 first:pt-0 last:pb-0"><span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-slate-50 text-slate-500"><Icon size={15} /></span><div className="min-w-0 flex-1"><p className="text-xs font-medium text-slate-800">{item.title}</p><p className="mt-1 text-[11px] text-slate-500">{item.detail}</p></div><span className="shrink-0 pt-0.5 text-[10px] text-slate-400">{item.time}</span></div> })}</div>
                </section>
                <section className="overflow-hidden rounded-xl border border-slate-200/80 bg-white shadow-[0_2px_10px_rgba(15,23,42,0.025)] xl:col-span-2">
                    <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4 sm:px-6"><div><h2 className="text-sm font-semibold text-slate-900">Companies to review</h2><p className="mt-1 text-[11px] text-slate-500">Employer accounts requiring attention</p></div><Link to="/admin/companies" className="inline-flex items-center gap-1 text-xs font-medium text-indigo-600 hover:text-indigo-700">View companies<ArrowRight size={14} /></Link></div>
                    <div className="overflow-x-auto"><table className="w-full min-w-160 text-left"><thead><tr className="bg-slate-50/70 text-[9px] font-semibold uppercase tracking-[0.12em] text-slate-500"><th className="px-5 py-3">Company</th><th className="px-5 py-3">Industry</th><th className="px-5 py-3">Location</th><th className="px-5 py-3">Open jobs</th><th className="px-5 py-3">Status</th></tr></thead><tbody className="divide-y divide-slate-100">{companies.slice(0, 3).map((company) => <tr key={company.id}><td className="px-5 py-3.5 text-xs font-semibold text-slate-800">{company.name}</td><td className="px-5 py-3.5 text-xs text-slate-500">{company.industry}</td><td className="px-5 py-3.5 text-xs text-slate-500">{company.location}</td><td className="px-5 py-3.5 text-xs text-slate-600">{company.jobs}</td><td className="px-5 py-3.5"><StatusBadge status={company.status} /></td></tr>)}</tbody></table></div>
                </section>
            </div>
        </div>
    )
}
