import { Wand2 } from 'lucide-react'
import { Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Select } from '@/components/ui/select'

import React from 'react'
import { Briefcase } from 'lucide-react'
import { X } from 'lucide-react'
import { TrendingUp } from 'lucide-react'
import { SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../../components/ui/select'
import { useState } from 'react'
import JobFilter from './JobFilter'
import JobCard from './JobCard'
import { jobs } from './DummyJobs'


const SORT_OPTIONS = [
  { value: "newest", label: "Newest first" },
  { value: "salary-high", label: "Salary: high -> low" },
  { value: "salary-low", label: "Salary: low -> high" },
  { value: "most-applied", label: "Most applied" }
]


const Jobs = () => {
  const [aiQuery, setAiQuery] = React.useState('')
  const [sortBy, setSortBy] = useState(SORT_OPTIONS[0].value);
  const [page, setPage] = useState(1);

  const handleSortBy = (value) => {
    (setSortBy(value), setPage(1))
  };

  const handleEnhance = () => {
    // Handle the AI search logic here
    console.log('AI Search Query:', aiQuery)
  }
  return (
    <div className='w-full'>
      {/* Hero Section */}
      <section className='bg-linear-to-br from-primary via-blue-950 to-indigo-950 px-4 py-14 text-center sm:py-16'>
        <div className='mx-auto w-full max-w-4xl'>
          <div className='inline-flex items-center gap-2 text-white bg-white/15 rounded-full mb-4 text-sm py-1.5 px-3 backdrop-blur-sm'>
            <Sparkles className="h-4 w-4" />
            AI-Powered Job Portal
          </div>
          <h1 className='text-3xl sm:text-4xl font-bold text-white mb-2'>Find Your Next Career Opportunity</h1>
          <p className='text-blue-100 mb-8 text-sm sm:text-base'>
            Discover the perfect job match with our AI-powered job portal.
          </p>

          {/* AI Search Card */}
          <div className='space-y-3 rounded-2xl border border-white/50 bg-white p-4 text-left shadow-2xl shadow-slate-950/20 sm:p-5'>

            <div className='relative'>
              <Wand2 className="absolute left-3 top-3 h-4 w-4 text-slate-400 pointer-events-none" />
              <textarea
                value={aiQuery}
                onChange={(e) => setAiQuery(e.target.value)}
                placeholder={"Describe the job you\'re looking for... \nE.g. Software Engineer with 5 years of experience in React and Node.js"
                }
                rows={3}
                className='w-full resize-none rounded-lg border border-slate-200 bg-slate-50 py-3 pl-9 pr-4 text-sm text-slate-800 placeholder:text-slate-400 transition focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-100'/>
            </div>

            <div className='flex items-center justify-between'>
              <p className='text-xs text-slate-400'>
                Tip: Ctrl + Enter to search
              </p>
              <Button onClick={handleEnhance} className='cursor-pointer rounded-xl px-5 text-sm font-medium text-white transition'>
                <Wand2 className='h-4 w-4 mr-1.5' /> Search With AI
              </Button>
            </div>
          </div>
        </div>
      </section>

      <main className='flex flex-col items-center justify-between'>
        <section className='mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8'>
          <div className='mb-6 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center'>

            <div className='flex flex-wrap items-center gap-3'>
              <div className='flex items-center gap-3'>
                <div className='h-8 w-8 rounded-lg bg-blue-100 flex items-center justify-center'>
                  <Briefcase className='h-4 w-4 text-brand' />
                </div>
                <div>
                  <p className='text-sm font-semibold text-slate-800'>{20} Jobs found</p>
                  <p className='text-xs text-slate-500'>java developer</p>
                </div>
              </div>

              <Badge className='bg-blue-100 text-primary hover:bg-blue-200 cursor-pointer'>
                <X className='h-3 w-3 mr-1' />
                {4} filters
              </Badge>
            </div>
            <div>
              <div className='flex items-center gap-2 text-slate-500'>
                <TrendingUp className='h-4 w-4' />
                <Select value={sortBy} onValueChange={handleSortBy}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>

                  <SelectContent>
                    {SORT_OPTIONS.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>

                </Select>
              </div>
            </div>
          </div>

          {/* Main Grid */}
          <div className='grid grid-cols-1 lg:grid-cols-4 gap-6'>
            <div>
              <JobFilter />
            </div>

            {/* Job Lists  */}
            <div className='lg:col-span-3 space-y-3'>
              {jobs.map((job) => <JobCard key={job.id} job={job} />)}
            </div>
          </div>
        </section>
      </main>


    </div>
  )
}

export default Jobs
