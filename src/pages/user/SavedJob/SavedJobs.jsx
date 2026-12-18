import { Bookmark } from 'lucide-react'
import React from 'react'
import { Button } from '../../../components/ui/button'
import { Briefcase } from 'lucide-react'
import { saveJobs } from './DummySavedJobs'
import SavedJobCard from './SavedJobCard'

const SavedJobs = () => {
    return (
        <div className='max-w-5xl min-w-5xl max-auto px-4 sm:px-6 lg:px-8 py-8'>
            <div className='flex justify-between items-center'>
                <div className='mb-8'>
                    <h1 className='text-2xl font-bold text-slate-900 flex items-center gap-2'>
                        <Bookmark className='w-6 h-6 text-primary' />
                        Saved Jobs
                    </h1>
                    <p className='text-slate-500 text-sm mt-1'>2 Jobs Saved</p>
                </div>
                <div>
                    <Button variant='outline' className={'py-5'}>
                        <Briefcase />
                        Browse Jobs
                    </Button>
                </div>
            </div>

            {/* Job Lists  */}
            <div>
                {saveJobs.map((job) => <SavedJobCard key={job.id} savedJob={job} />)}
            </div>
        </div>
    )
}

export default SavedJobs
