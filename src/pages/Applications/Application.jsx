import { FileText } from 'lucide-react'
import React from 'react'
import ApplicationStateCard from './APplicationStateCard'
import { Briefcase } from 'lucide-react'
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
            </div>
        </div >
    )
}

export default Application
