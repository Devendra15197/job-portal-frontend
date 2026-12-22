import { BriefcaseBusiness, ChevronDown } from 'lucide-react'
import React from 'react'
import { Link, NavLink } from 'react-router-dom'

const Sidebar = ({ navigation = [] }) => {
    return (
        <aside className='flex h-screen w-64 shrink-0 flex-col border-r border-slate-800/80 bg-slate-950 text-slate-300'>
            <div className='flex h-16 shrink-0 items-center border-b border-slate-800/80 px-5'>
                <Link
                    to='/employer'
                    className='flex items-center gap-3 rounded-lg outline-none transition-opacity hover:opacity-90 focus-visible:ring-2 focus-visible:ring-violet-500'
                >
                    <div className='flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-violet-500 to-indigo-600 shadow-lg shadow-violet-950/50 ring-1 ring-white/10'>
                        <BriefcaseBusiness className='h-4 w-4 text-white' />
                    </div>
                    <div className='min-w-0'>
                        <p className='text-sm font-bold leading-tight text-white'>CareerHub.AI</p>
                        <p className='mt-0.5 text-[10px] font-medium uppercase tracking-[0.16em] text-slate-500'>Employer Dashboard</p>
                    </div>
                </Link>
            </div>

            <nav className='flex-1 overflow-y-auto px-3 py-5' aria-label='Employer navigation'>
                <div className='space-y-6'>
                    {navigation.map((section) => (
                        <div key={section.title}>
                            <p className='mb-2 px-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-600'>
                                {section.title}
                            </p>
                            <div className='space-y-1'>
                                {section.items.map((item) => {
                                    const Icon = item.icon
                                    return (
                                        <NavLink
                                            key={item.name}
                                            to={item.href}
                                            end
                                            className={({ isActive }) =>
                                                `relative flex h-10 items-center gap-3 rounded-lg px-3 text-sm font-medium transition-all duration-200 outline-none focus-visible:ring-2 focus-visible:ring-violet-500 ${isActive
                                                    ? 'bg-violet-500/15 text-violet-300 shadow-[inset_0_0_0_1px_rgba(139,92,246,0.12)]'
                                                    : 'text-slate-400 hover:bg-slate-900 hover:text-slate-100'
                                                }`
                                            }
                                        >
                                            {({ isActive }) => (
                                                <>
                                                    {isActive && (
                                                        <span className='absolute left-0 h-5 w-0.5 rounded-r-full bg-violet-400' />
                                                    )}
                                                    {Icon && (
                                                        <Icon
                                                            className={`h-4.5 w-4.5 shrink-0 transition-colors ${isActive ? 'text-violet-400' : 'text-slate-500 group-hover:text-slate-300'
                                                                }`}
                                                        />
                                                    )}
                                                    <span>{item.name}</span>
                                                </>
                                            )}
                                        </NavLink>
                                    )
                                })}
                            </div>
                        </div>
                    ))}
                </div>
            </nav>

            <div className='border-t border-slate-800/80 p-3'>
                <button className='flex w-full items-center gap-3 rounded-xl px-2 py-2 text-left transition-colors hover:bg-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500'>
                    <div className='flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-linear-to-br from-slate-600 to-slate-800 text-xs font-bold text-white ring-2 ring-slate-800'>
                        DP
                    </div>
                    <div className='min-w-0 flex-1'>
                        <p className='truncate text-sm font-semibold text-slate-200'>Devendra Pawar</p>
                        <p className='truncate text-xs text-slate-500'>Administrator</p>
                    </div>
                    <ChevronDown className='h-4 w-4 text-slate-500' />
                </button>
            </div>
        </aside>
    )
}

export default Sidebar
