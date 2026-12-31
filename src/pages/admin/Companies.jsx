import { Building2, Clock3, ShieldCheck } from 'lucide-react'
import AdminResourcePage from './AdminResourcePage'
import { companies } from './adminData'

export default function Companies() {
    return <AdminResourcePage eyebrow="Management" title="Companies" description="Review employer profiles and manage company accounts." icon={Building2} actionLabel="Add company" items={companies} stats={[
        { label: 'Registered companies', value: companies.length, icon: Building2, tone: 'indigo' },
        { label: 'Approved accounts', value: companies.filter((company) => company.status === 'Approved').length, icon: ShieldCheck, tone: 'teal' },
        { label: 'Awaiting review', value: companies.filter((company) => company.status !== 'Approved').length, icon: Clock3, tone: 'amber' },
    ]} columns={[{ key: 'name', label: 'Company' }, { key: 'industry', label: 'Industry' }, { key: 'location', label: 'Location' }, { key: 'jobs', label: 'Open jobs' }, { key: 'status', label: 'Status' }]} />
}
