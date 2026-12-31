import { useState } from 'react'
import { Bell, BriefcaseBusiness, Building2, ChevronLeft, CircleHelp, LayoutDashboard, LogOut, Menu, Search, Settings, Shield, Users, X } from 'lucide-react'
import { NavLink, Outlet, useLocation } from 'react-router-dom'

const navigation = [
    {
        label: 'Overview',
        items: [{ label: 'Dashboard', to: '/admin', icon: LayoutDashboard, end: true }],
    },
    {
        label: 'Management',
        items: [
            { label: 'Users', to: '/admin/users', icon: Users },
            { label: 'Companies', to: '/admin/companies', icon: Building2 },
            { label: 'Job Metadata', to: '/admin/job-metadata', icon: BriefcaseBusiness },
        ],
    },
    {
        label: 'System',
        items: [{ label: 'Settings', to: '/admin/settings', icon: Settings }],
    },
]

function AdminSidebar({ open, onClose }) {
    return (
        <>
            {open && <button aria-label="Close navigation" onClick={onClose} className="fixed inset-0 z-40 bg-slate-950/50 lg:hidden" />}
            <aside className={`fixed inset-y-0 left-0 z-50 flex w-62 flex-col bg-[#111827] text-slate-300 transition-transform duration-200 lg:static lg:z-auto lg:translate-x-0 ${open ? 'translate-x-0' : '-translate-x-full'}`}>
                <div className="flex h-19 items-center justify-between border-b border-white/[0.07] px-5">
                    <div className="flex items-center gap-3">
                        <span className="flex size-9 items-center justify-center rounded-xl bg-linear-to-br from-indigo-400 to-violet-600 text-white shadow-lg shadow-indigo-950/40"><Shield size={18} /></span>
                        <div><p className="text-sm font-semibold tracking-tight text-white">zosh hire</p><p className="mt-0.5 text-[10px] tracking-wide text-slate-500">ADMINISTRATION</p></div>
                    </div>
                    <button onClick={onClose} aria-label="Close navigation" className="rounded-md p-1 text-slate-500 hover:bg-white/10 hover:text-white lg:hidden"><X size={18} /></button>
                </div>
                <nav aria-label="Admin navigation" className="flex-1 space-y-7 overflow-y-auto px-3 py-6">
                    {navigation.map((section) => (
                        <div key={section.label}>
                            <p className="mb-2.5 px-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-500">{section.label}</p>
                            <div className="space-y-1">
                                {section.items.map(({ label, to, icon: Icon, end }) => (
                                    <NavLink key={label} to={to} end={end} onClick={onClose} className={({ isActive }) => `group flex h-10 items-center gap-3 rounded-lg px-3 text-[13px] font-medium transition-colors ${isActive ? 'bg-indigo-500/15 text-white shadow-[inset_0_0_0_1px_rgba(129,140,248,0.12)]' : 'text-slate-400 hover:bg-white/5 hover:text-slate-100'}`}>
                                        {({ isActive }) => <><Icon size={17} className={isActive ? 'text-indigo-300' : 'text-slate-500 group-hover:text-slate-300'} /><span>{label}</span></>}
                                    </NavLink>
                                ))}
                            </div>
                        </div>
                    ))}
                </nav>
                <div className="space-y-1 border-t border-white/[0.07] p-3">
                    <a href="mailto:support@zoshhire.com" className="flex h-10 items-center gap-3 rounded-lg px-3 text-[13px] font-medium text-slate-400 hover:bg-white/5 hover:text-slate-100"><CircleHelp size={17} className="text-slate-500" />Help & support</a>
                    <button className="flex h-10 w-full items-center gap-3 rounded-lg px-3 text-[13px] font-medium text-slate-400 hover:bg-white/5 hover:text-slate-100"><LogOut size={17} className="text-slate-500" />Log out</button>
                    <div className="mt-3 flex items-center gap-3 border-t border-white/[0.07] px-2 pt-4">
                        <div className="flex size-9 items-center justify-center rounded-full bg-rose-500 text-xs font-semibold text-white">A</div>
                        <div className="min-w-0"><p className="truncate text-xs font-semibold text-slate-100">Administrator</p><p className="mt-0.5 truncate text-[11px] text-slate-500">admin@zoshhire.com</p></div>
                    </div>
                </div>
            </aside>
        </>
    )
}

function AdminTopbar({ onMenuClick }) {
    const location = useLocation()
    const section = location.pathname.split('/')[2]
    const [search, setSearch] = useState('')
    return (
        <header className="sticky top-0 z-30 flex h-17 items-center justify-between gap-4 border-b border-slate-200/80 bg-white/95 px-4 backdrop-blur sm:px-7 lg:px-9">
            <button onClick={onMenuClick} aria-label="Open navigation" className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 lg:hidden"><Menu size={19} /></button>
            <label className="flex h-10 w-full max-w-122.5 items-center gap-2.5 rounded-lg border border-slate-200 bg-slate-50/70 px-3 text-slate-400 transition focus-within:border-indigo-300 focus-within:bg-white focus-within:ring-4 focus-within:ring-indigo-500/10">
                <Search size={16} />
                <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search users, jobs, companies..." aria-label="Search admin portal" className="w-full bg-transparent text-xs text-slate-700 outline-none placeholder:text-slate-400" />
                {search && <button aria-label="Clear search" onClick={() => setSearch('')} className="text-slate-400 hover:text-slate-700"><X size={14} /></button>}
            </label>
            <div className="flex shrink-0 items-center gap-2 sm:gap-4">
                <button aria-label="Notifications" className="relative rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-800"><Bell size={18} /><span className="absolute right-1.5 top-1.5 size-2 rounded-full border-2 border-white bg-rose-500" /></button>
                <div className="hidden h-8 w-px bg-slate-200 sm:block" />
                <button className="flex items-center gap-2.5 rounded-lg p-1.5 text-left hover:bg-slate-50">
                    <span className="flex size-8 items-center justify-center rounded-full bg-rose-500 text-xs font-semibold text-white">A</span>
                    <span className="hidden text-xs font-medium text-slate-700 sm:block">Administrator</span>
                    <ChevronLeft size={14} className="hidden -rotate-90 text-slate-400 sm:block" />
                </button>
            </div>
            <span className="sr-only">Current section: {section || 'dashboard'}</span>
        </header>
    )
}

export default function AdminLayout() {
    const [menuOpen, setMenuOpen] = useState(false)
    return (
        <div className="min-h-screen bg-[#f7f8fc] lg:flex">
            <AdminSidebar open={menuOpen} onClose={() => setMenuOpen(false)} />
            <div className="flex min-h-screen min-w-0 flex-1 flex-col">
                <AdminTopbar onMenuClick={() => setMenuOpen(true)} />
                <main className="flex-1 px-4 py-7 sm:px-7 lg:px-9 lg:py-9"><Outlet /></main>
            </div>
        </div>
    )
}
