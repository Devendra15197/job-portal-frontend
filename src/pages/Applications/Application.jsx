import { FileText } from 'lucide-react'
import React from 'react'
import ApplicationStateCard from './APplicationStateCard'
import { Briefcase } from 'lucide-react'
import { TrendingUp } from 'lucide-react'
import { CheckCircle2 } from 'lucide-react'
import { Users } from 'lucide-react'

const Application = () => {

    const stats = {
        total: 5,
        active: 4,
        shortlisted: 2,
        hired: 1
    }

    return (
        <div className='max-w-5xl min-w-5xl max-auto px-4 sm:px-6 lg:px-8 py-8'>
            <div className='mb-8'>
                <h1 className='text-2xl font-bold text-slate-900 flex items-center gap-2'>
                    <FileText className='w-6 h-6 text-primary' />
                    My Applications
                </h1>
                <p className='text-slate-500 text-sm mt-1'>Track and manage your job applications</p>
            </div>
            {/* State Cards */}
            <div className='grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8'>
                <ApplicationStateCard
                    label={"Total Applied"}
                    value={stats.total}
                    icon={Briefcase}
                    color={"text-primary bg-blue-50"}
                />
                <ApplicationStateCard
                    label={"Total Active"}
                    value={stats.active}
                    icon={TrendingUp}
                    color={"text-primary bg-indigo-50"}
                />
                <ApplicationStateCard
                    label={"Total Shortlisted"}
                    value={stats.shortlisted}
                    icon={CheckCircle2}
                    color={"text-primary bg-purple-50"}
                />
                <ApplicationStateCard
                    label={"Total Hired"}
                    value={stats.hired}
                    icon={Users}
                    color={"text-primary bg-green-50"}
                />
            </div>
            <div className='bg-white rounded-lg shadow-sm p-4'>
                <p className='text-slate-500 text-sm'>No applications found.</p>
            </div>
        </div >
    )
}

export default Application
