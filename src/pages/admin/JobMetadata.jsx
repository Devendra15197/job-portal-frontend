import { BriefcaseBusiness, Layers3, Tags } from 'lucide-react'
import AdminResourcePage from './AdminResourcePage'
import { jobCategories } from './adminData'

export default function JobMetadata() {
    return <AdminResourcePage eyebrow="Management" title="Job Metadata" description="Maintain job categories and the taxonomy used across listings." icon={Layers3} actionLabel="Add category" items={jobCategories} stats={[
        { label: 'Job categories', value: jobCategories.length, icon: Layers3, tone: 'indigo' },
        { label: 'Active listings', value: jobCategories.reduce((total, category) => total + category.jobs, 0), icon: BriefcaseBusiness, tone: 'teal' },
        { label: 'Active categories', value: jobCategories.filter((category) => category.status === 'Active').length, icon: Tags, tone: 'violet' },
    ]} columns={[{ key: 'name', label: 'Category' }, { key: 'slug', label: 'Slug' }, { key: 'jobs', label: 'Open jobs' }, { key: 'status', label: 'Status' }]} />
}
