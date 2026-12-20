import { BriefcaseBusiness, UserRound } from 'lucide-react'
import { Link, NavLink } from 'react-router-dom'

const links = [
    { label: 'Find jobs', to: '/' },
    { label: 'Applications', to: '/applications' },
    { label: 'Saved jobs', to: '/saved-jobs' },
]

const Navbar = () => (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 shadow-sm shadow-slate-900/[0.02] backdrop-blur">
        <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8" aria-label="Main navigation">
            <Link to="/" className="flex items-center gap-2.5 rounded-lg text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-700 text-white shadow-sm">
                    <BriefcaseBusiness className="h-5 w-5" />
                </span>
                <span className="text-lg font-bold tracking-tight">Career<span className="text-blue-700">Hub</span></span>
            </Link>

            <div className="hidden items-center gap-1 md:flex">
                {links.map(({ label, to }) => (
                    <NavLink
                        key={to}
                        to={to}
                        end={to === '/'}
                        className={({ isActive }) => `rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${isActive ? 'bg-blue-50 text-blue-700' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-950'}`}
                    >
                        {label}
                    </NavLink>
                ))}
            </div>

            <div className="flex items-center gap-2">
                <Link to="/profile" className="hidden items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-700 transition hover:border-slate-300 hover:bg-slate-50 sm:flex">
                    <UserRound className="h-4 w-4" /> Profile
                </Link>
            </div>
        </nav>
        <div className="flex gap-1 overflow-x-auto border-t border-slate-100 px-4 py-2 md:hidden">
            {links.map(({ label, to }) => (
                <NavLink key={to} to={to} end={to === '/'} className={({ isActive }) => `shrink-0 rounded-md px-3 py-1.5 text-xs font-medium ${isActive ? 'bg-blue-50 text-blue-700' : 'text-slate-600'}`}>
                    {label}
                </NavLink>
            ))}
            <NavLink to="/profile" className={({ isActive }) => `shrink-0 rounded-md px-3 py-1.5 text-xs font-medium ${isActive ? 'bg-blue-50 text-blue-700' : 'text-slate-600'}`}>Profile</NavLink>
        </div>
    </header>
)

export default Navbar
