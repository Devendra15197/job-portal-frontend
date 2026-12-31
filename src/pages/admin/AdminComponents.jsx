import { ArrowDownRight, ArrowUpRight } from 'lucide-react'

export function PageHeading({ eyebrow, title, description, action }) {
    return (
        <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
                {eyebrow && <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-indigo-600">{eyebrow}</p>}
                <h1 className="text-[26px] font-semibold tracking-[-0.035em] text-slate-900">{title}</h1>
                {description && <p className="mt-1.5 text-[13px] text-slate-500">{description}</p>}
            </div>
            {action}
        </div>
    )
}

export function StatCard({ label, value, icon: Icon, tone = 'indigo', trend }) {
    const tones = {
        indigo: 'bg-indigo-50 text-indigo-600',
        teal: 'bg-teal-50 text-teal-600',
        violet: 'bg-violet-50 text-violet-600',
        rose: 'bg-rose-50 text-rose-600',
        amber: 'bg-amber-50 text-amber-600',
        blue: 'bg-sky-50 text-sky-600',
    }
    return (
        <section className="rounded-xl border border-slate-200/80 bg-white p-4 shadow-[0_2px_10px_rgba(15,23,42,0.025)] sm:p-5">
            <div className="flex items-center justify-between">
                <span className={`flex size-9 items-center justify-center rounded-lg ${tones[tone] || tones.indigo}`}><Icon size={17} /></span>
                {trend && <span className={`inline-flex items-center gap-1 text-[11px] font-medium ${trend.startsWith('-') ? 'text-rose-600' : 'text-emerald-600'}`}>{trend.startsWith('-') ? <ArrowDownRight size={14} /> : <ArrowUpRight size={14} />}{trend.replace('-', '')}</span>}
            </div>
            <p className="mt-4 text-[25px] font-semibold leading-none tracking-tight text-slate-900">{value}</p>
            <p className="mt-2 text-xs text-slate-500">{label}</p>
        </section>
    )
}

export function StatusBadge({ status }) {
    const active = status.toLowerCase() === 'active' || status.toLowerCase() === 'approved'
    const pending = status.toLowerCase() === 'pending' || status.toLowerCase() === 'review'
    const style = active ? 'bg-emerald-50 text-emerald-700' : pending ? 'bg-amber-50 text-amber-700' : 'bg-rose-50 text-rose-700'
    return <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-semibold ${style}`}><span className={`size-1.5 rounded-full ${active ? 'bg-emerald-500' : pending ? 'bg-amber-500' : 'bg-rose-500'}`} />{status}</span>
}

export function RoleBadge({ role }) {
    const tone = role === 'Admin' ? 'bg-rose-50 text-rose-700' : role === 'Employer' ? 'bg-violet-50 text-violet-700' : 'bg-sky-50 text-sky-700'
    return <span className={`inline-flex rounded-md px-2 py-1 text-[10px] font-semibold ${tone}`}>{role}</span>
}
