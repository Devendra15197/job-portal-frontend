import { useMemo, useState } from 'react'
import { Search, Plus, MoreHorizontal } from 'lucide-react'
import { PageHeading, StatCard, StatusBadge } from './AdminComponents'

export default function AdminResourcePage({ title, description, eyebrow, icon: Icon, stats, columns, items, actionLabel }) {
    const [query, setQuery] = useState('')
    const filteredItems = useMemo(() => items.filter((item) => Object.values(item).join(' ').toLowerCase().includes(query.toLowerCase())), [items, query])

    return (
        <div className="mx-auto max-w-360">
            <PageHeading eyebrow={eyebrow} title={title} description={description} action={actionLabel && <button className="inline-flex h-10 items-center gap-2 rounded-lg bg-slate-900 px-3.5 text-xs font-medium text-white shadow-sm transition hover:bg-slate-700"><Plus size={15} />{actionLabel}</button>} />
            {stats && <div className="mb-7 grid grid-cols-1 gap-3 sm:grid-cols-3">{stats.map((stat) => <StatCard key={stat.label} {...stat} />)}</div>}
            <section className="overflow-hidden rounded-xl border border-slate-200/80 bg-white shadow-[0_2px_10px_rgba(15,23,42,0.025)]">
                <div className="flex flex-col gap-3 border-b border-slate-100 p-4 sm:flex-row sm:items-center sm:justify-between sm:px-5"><div><h2 className="text-sm font-semibold text-slate-900">{title} directory <span className="ml-1.5 rounded-md bg-slate-100 px-1.5 py-0.5 text-[10px] font-medium text-slate-500">{filteredItems.length}</span></h2><p className="mt-1 text-[11px] text-slate-500">Browse and manage platform {title.toLowerCase()}.</p></div><label className="relative flex h-9 w-full items-center sm:w-64"><Search size={14} className="absolute left-3 text-slate-400" /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={`Search ${title.toLowerCase()}...`} className="h-full w-full rounded-lg border border-slate-200 bg-white pl-9 pr-3 text-xs outline-none placeholder:text-slate-400 focus:border-indigo-300 focus:ring-3 focus:ring-indigo-500/10" /></label></div>
                <div className="overflow-x-auto"><table className="w-full min-w-170 text-left"><thead><tr className="bg-slate-50/80 text-[9px] font-semibold uppercase tracking-[0.12em] text-slate-500">{columns.map((column) => <th key={column.key} className="px-5 py-3.5">{column.label}</th>)}<th className="w-12 px-4 py-3.5"><span className="sr-only">Actions</span></th></tr></thead><tbody className="divide-y divide-slate-100">{filteredItems.map((item) => <tr key={item.id} className="transition-colors hover:bg-slate-50/70">{columns.map((column) => <td key={column.key} className="px-5 py-4 text-xs text-slate-600">{column.key === 'status' ? <StatusBadge status={item[column.key]} /> : column.key === 'name' ? <div className="flex items-center gap-3"><span className="flex size-8 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600"><Icon size={15} /></span><span className="font-semibold text-slate-800">{item[column.key]}</span></div> : item[column.key]}</td>)}<td className="px-4 py-3"><button aria-label={`More actions for ${item.name}`} className="rounded-md p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"><MoreHorizontal size={16} /></button></td></tr>)}{filteredItems.length === 0 && <tr><td colSpan={columns.length + 1} className="px-5 py-14 text-center text-xs text-slate-500">No matching records found.</td></tr>}</tbody></table></div>
                <div className="border-t border-slate-100 px-5 py-3.5 text-[11px] text-slate-500">Showing <span className="font-medium text-slate-700">{filteredItems.length}</span> of <span className="font-medium text-slate-700">{items.length}</span> records</div>
            </section>
        </div>
    )
}
