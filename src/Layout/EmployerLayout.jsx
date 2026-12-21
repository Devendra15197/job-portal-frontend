import React from 'react'
import Sidebar from './Sidebar'
import { Outlet } from 'react-router-dom'
import { LayoutDashboard, Briefcase, PlusCircle, FileText, Users, BrainCircuit, Building2, Settings } from 'lucide-react'

const navigation = [
    {
        title: "Overview",
        items: [
            { name: "Dashboard", href: "/employer/dashboard", icon: LayoutDashboard },
        ],
    },
    {
        title: "Hiring",
        items: [
            { name: "All Jobs", href: "/employer/jobs", icon: Briefcase },
            { name: "Create Job", href: "/employer/jobs/create", icon: PlusCircle },
            { name: "Applications", href: "/employer/applications", icon: FileText },
            { name: "Candidates", href: "/employer/candidates", icon: Users },
        ],
    },
    {
        title: "Tools",
        items: [
            { name: "AI Screening", href: "/employer/ai-screening", icon: BrainCircuit },
        ],
    },
    {
        title: "Account",
        items: [
            { name: "Company Profile", href: "/employer/company", icon: Building2 },
            { name: "Settings", href: "/employer/settings", icon: Settings },
        ],
    },
]

const EmployerLayout = () => {
    return (
        <div className='flex h-screen overflow-hidden bg-slate-50'>
            <Sidebar navigation={navigation} />

            <main className='min-w-0 flex-1 overflow-y-auto p-6 lg:p-8'>
                <Outlet />
            </main>
        </div>
    )
}

export default EmployerLayout
