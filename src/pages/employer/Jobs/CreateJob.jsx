import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
    ArrowLeft,
    BriefcaseBusiness,
    Check,
    CircleHelp,
    Sparkles,
    WandSparkles,
    MapPin,
    DollarSign,
    Settings2,
    Tags,
} from 'lucide-react'
import { Button } from '../../../components/ui/button'
import { Checkbox } from '../../../components/ui/checkbox'
import { Input } from '../../../components/ui/input'
import { Textarea } from '../../../components/ui/textarea'
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '../../../components/ui/select'

const STORAGE_KEY = 'employer-job-listings'

const initialForm = {
    title: '',
    description: '',
    requirements: '',
    responsibilities: '',
    benefits: '',
    category: '',
    jobType: '',
    workMode: '',
    experienceLevel: '',
    city: '',
    state: '',
    country: '',
    zipCode: '',
    address: '',
    minSalary: '',
    maxSalary: '',
    currency: 'USD',
    salaryPeriod: '',
    salaryNegotiable: true,
    salaryDisclosed: true,
    applicationDeadline: '',
    expiresAt: '',
    skills: '',
    tags: '',
    openings: '1',
}

const categories = [
    'Engineering',
    'Product Design',
    'Data & Analytics',
    'Marketing',
    'Sales',
    'Human Resources',
    'Customer Support',
    'Finance',
    'Other',
]

const jobTypes = [
    { value: 'FULL_TIME', label: 'Full Time' },
    { value: 'PART_TIME', label: 'Part Time' },
    { value: 'CONTRACT', label: 'Contract' },
    { value: 'INTERNSHIP', label: 'Internship' },
    { value: 'TEMPORARY', label: 'Temporary' },
]

const workModes = [
    { value: 'REMOTE', label: 'Remote' },
    { value: 'HYBRID', label: 'Hybrid' },
    { value: 'ON_SITE', label: 'On Site' },
]

const experienceLevels = [
    { value: 'ENTRY_LEVEL', label: 'Entry Level' },
    { value: 'MID_LEVEL', label: 'Mid Level' },
    { value: 'SENIOR_LEVEL', label: 'Senior Level' },
    { value: 'EXECUTIVE', label: 'Executive' },
]

const currencies = [
    { value: 'USD', label: 'USD — US Dollar' },
    { value: 'CAD', label: 'CAD — Canadian Dollar' },
    { value: 'EUR', label: 'EUR — Euro' },
    { value: 'GBP', label: 'GBP — British Pound' },
    { value: 'INR', label: 'INR — Indian Rupee' },
]

const salaryPeriods = [
    { value: 'HOUR', label: 'Per hour' },
    { value: 'MONTH', label: 'Per month' },
    { value: 'YEAR', label: 'Per year' },
]

const suggestedSkills = ['Communication', 'Problem solving', 'Teamwork']
const suggestedTags = ['Urgent hiring', 'Remote friendly', 'Visa sponsorship']

const checklistFields = [
    ['title', 'Title'],
    ['description', 'Description'],
    ['category', 'Category'],
    ['jobType', 'Job Type'],
    ['workMode', 'Work Mode'],
    ['experienceLevel', 'Experience Level'],
    ['skills', 'Skills'],
    ['city', 'Location'],
    ['minSalary', 'Salary'],
]

const formCardClass = 'rounded-xl border bg-card p-5 shadow-sm sm:p-6'
const fieldLabelClass = 'mb-2 block text-sm font-medium'

const CreateJob = () => {
    const navigate = useNavigate()
    const [form, setForm] = useState(initialForm)
    const [saveMessage, setSaveMessage] = useState('')
    const [errorMessage, setErrorMessage] = useState('')

    const completedFields = useMemo(
        () => checklistFields.filter(([key]) => Boolean(form[key]?.trim())).length,
        [form],
    )

    const updateField = (key, value) => {
        setForm((currentForm) => ({ ...currentForm, [key]: value }))
        setErrorMessage('')
        setSaveMessage('')
    }

    const saveJob = (status) => {
        if (status === 'Open') {
            const missingFields = checklistFields
                .filter(([key]) => !form[key]?.trim())
                .map(([, label]) => label)

            if (missingFields.length) {
                setErrorMessage(`Complete the required fields before publishing: ${missingFields.join(', ')}.`)
                return
            }
        }

        const parsedSkills = form.skills
            .split(',')
            .map((skill) => skill.trim())
            .filter(Boolean)
        const parsedTags = form.tags
            .split(',')
            .map((tag) => tag.trim())
            .filter(Boolean)
        const savedJob = {
            id: Date.now(),
            isLocal: true,
            title: form.title.trim() || 'Untitled job',
            status,
            type: jobTypes.find((type) => type.value === form.jobType)?.label ?? 'Not specified',
            mode: workModes.find((mode) => mode.value === form.workMode)?.label ?? 'Not specified',
            category: form.category,
            location: [form.city, form.state, form.country].filter(Boolean).join(', ') || 'Location not specified',
            address: form.address,
            zipCode: form.zipCode,
            applicants: 0,
            capacity: Number(form.openings) || 1,
            deadline: [form.applicationDeadline, form.expiresAt].filter(Boolean).map((date) => (
                new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric' }).format(new Date(`${date}T00:00:00`))
            ))[0] ?? '—',
            salary: {
                min: Number(form.minSalary) || null,
                max: Number(form.maxSalary) || null,
                currency: form.currency,
                period: form.salaryPeriod,
                negotiable: form.salaryNegotiable,
                disclosed: form.salaryDisclosed,
            },
            posted: new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric' }).format(new Date()),
            details: {
                ...form,
                skills: parsedSkills,
                tags: parsedTags,
                status,
            },
        }

        try {
            const existingJobs = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || '[]')
            window.localStorage.setItem(STORAGE_KEY, JSON.stringify([...existingJobs, savedJob]))
            setSaveMessage(`Job saved as ${status === 'Open' ? 'published' : 'a draft'}.`)
            navigate('/employer/jobs')
        } catch {
            setErrorMessage('Unable to save the job in this browser. Please check your browser storage settings.')
        }
    }

    const renderSelect = (key, placeholder, options) => (
        <Select value={form[key]} onValueChange={(value) => updateField(key, value)}>
            <SelectTrigger id={key} className="w-full bg-background">
                <SelectValue placeholder={placeholder} />
            </SelectTrigger>
            <SelectContent>
                {options.map((option) => {
                    const value = typeof option === 'string' ? option : option.value
                    const label = typeof option === 'string' ? option : option.label
                    return <SelectItem key={value} value={value}>{label}</SelectItem>
                })}
            </SelectContent>
        </Select>
    )

    const addSuggestions = (field, suggestions) => {
        const currentItems = form[field].split(',').map((item) => item.trim()).filter(Boolean)
        const nextItems = [...new Set([...currentItems, ...suggestions])]
        updateField(field, nextItems.join(', '))
    }

    const suggestSalary = () => {
        if (!form.minSalary && !form.maxSalary) {
            updateField('minSalary', '50000')
            setForm((currentForm) => ({ ...currentForm, minSalary: '50000', maxSalary: '80000' }))
        } else if (!form.maxSalary) {
            updateField('maxSalary', String(Math.round(Number(form.minSalary || 50000) * 1.6)))
        } else {
            setSaveMessage('A salary range is already set. Adjust it to fit this role and location.')
        }
    }

    return (
        <div className="mx-auto w-full max-w-7xl space-y-5 pb-10">
            <Link
                to="/employer/jobs"
                className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
                <ArrowLeft aria-hidden="true" className="size-4" />
                Back to Jobs
            </Link>

            <div>
                <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">Post a New Job</h1>
                <p className="mt-1 text-sm text-muted-foreground">Fill in the details below. You can save a draft and publish later.</p>
            </div>

            <form onSubmit={(event) => { event.preventDefault(); saveJob('Open') }}>
                <div className="grid grid-cols-1 items-start gap-5 xl:grid-cols-[minmax(0,1fr)_300px]">
                    <div className="space-y-5">
                        <section className={formCardClass} aria-labelledby="job-details-heading">
                            <div className="mb-5 flex items-center gap-2">
                                <BriefcaseBusiness aria-hidden="true" className="size-4 text-muted-foreground" />
                                <h2 id="job-details-heading" className="font-semibold">Job Details</h2>
                            </div>

                            <div className="space-y-5">
                                <div>
                                    <label htmlFor="title" className={fieldLabelClass}>Job Title <span className="text-destructive">*</span></label>
                                    <Input
                                        id="title"
                                        value={form.title}
                                        onChange={(event) => updateField('title', event.target.value)}
                                        placeholder="e.g. Senior React Developer"
                                    />
                                </div>

                                <div>
                                    <label htmlFor="description" className={fieldLabelClass}>Description <span className="text-destructive">*</span></label>
                                    <Textarea
                                        id="description"
                                        value={form.description}
                                        onChange={(event) => updateField('description', event.target.value)}
                                        placeholder="Describe the role, culture, and what makes this position exciting..."
                                        rows={5}
                                    />
                                    <div className="mt-2 flex justify-end">
                                        <Button type="button" variant="ghost" size="sm" onClick={() => setSaveMessage('AI description suggestions are coming soon.')}>
                                            <WandSparkles aria-hidden="true" className="size-4" />
                                            Generate with AI
                                        </Button>
                                    </div>
                                </div>

                                <div className="grid gap-5 md:grid-cols-2">
                                    <div>
                                        <div className="mb-2 flex items-center justify-between gap-2">
                                            <label htmlFor="requirements" className="text-sm font-medium">Requirements</label>
                                            <button type="button" className="text-xs font-medium text-primary hover:underline" onClick={() => updateField('requirements', `${form.requirements}${form.requirements ? '\n' : ''}Relevant education, certification, or equivalent experience`)}>
                                                + Add from template
                                            </button>
                                        </div>
                                        <Textarea
                                            id="requirements"
                                            value={form.requirements}
                                            onChange={(event) => updateField('requirements', event.target.value)}
                                            placeholder="List qualifications, education, certifications..."
                                            rows={5}
                                        />
                                    </div>
                                    <div>
                                        <div className="mb-2 flex items-center justify-between gap-2">
                                            <label htmlFor="responsibilities" className="text-sm font-medium">Responsibilities</label>
                                            <button type="button" className="text-xs font-medium text-primary hover:underline" onClick={() => updateField('responsibilities', `${form.responsibilities}${form.responsibilities ? '\n' : ''}Collaborate with the team to deliver high-quality work`)}>
                                                + Add from template
                                            </button>
                                        </div>
                                        <Textarea
                                            id="responsibilities"
                                            value={form.responsibilities}
                                            onChange={(event) => updateField('responsibilities', event.target.value)}
                                            placeholder="Key duties and day-to-day tasks..."
                                            rows={5}
                                        />
                                    </div>
                                </div>

                                <div>
                                    <div className="mb-2 flex items-center justify-between gap-2">
                                        <label htmlFor="benefits" className="text-sm font-medium">Benefits</label>
                                        <button type="button" className="text-xs font-medium text-primary hover:underline" onClick={() => updateField('benefits', `${form.benefits}${form.benefits ? '\n' : ''}Health insurance, paid time off, and professional development budget`)}>
                                            + Add from template
                                        </button>
                                    </div>
                                    <Textarea
                                        id="benefits"
                                        value={form.benefits}
                                        onChange={(event) => updateField('benefits', event.target.value)}
                                        placeholder="Health insurance, equity, remote work, gym membership..."
                                        rows={3}
                                    />
                                </div>
                            </div>
                        </section>

                        <section className={formCardClass} aria-labelledby="classification-heading">
                            <h2 id="classification-heading" className="mb-5 font-semibold">Classification</h2>
                            <div className="grid gap-5 sm:grid-cols-2">
                                <div>
                                    <label htmlFor="category" className={fieldLabelClass}>Category <span className="text-destructive">*</span></label>
                                    {renderSelect('category', 'Select category', categories)}
                                </div>
                                <div>
                                    <label htmlFor="experienceLevel" className={fieldLabelClass}>Experience Level <span className="text-destructive">*</span></label>
                                    {renderSelect('experienceLevel', 'Select level', experienceLevels)}
                                </div>
                                <div>
                                    <label htmlFor="jobType" className={fieldLabelClass}>Job Type <span className="text-destructive">*</span></label>
                                    {renderSelect('jobType', 'Select type', jobTypes)}
                                </div>
                                <div>
                                    <label htmlFor="workMode" className={fieldLabelClass}>Work Mode <span className="text-destructive">*</span></label>
                                    {renderSelect('workMode', 'Select mode', workModes)}
                                </div>
                                <div>
                                    <label htmlFor="openings" className={fieldLabelClass}>Number of Openings</label>
                                    <Input
                                        id="openings"
                                        type="number"
                                        min="1"
                                        value={form.openings ?? ''}
                                        onChange={(event) => updateField('openings', event.target.value)}
                                        placeholder="1"
                                    />
                                </div>
                            </div>
                        </section>

                        <section className={formCardClass} aria-labelledby="skills-tags-heading">
                            <div className="mb-5 flex items-center gap-2">
                                <Tags aria-hidden="true" className="size-4 text-muted-foreground" />
                                <h2 id="skills-tags-heading" className="font-semibold">Skills & Tags</h2>
                            </div>
                            <div className="space-y-5">
                                <div>
                                    <div className="mb-2 flex items-center justify-between gap-3">
                                        <label htmlFor="skills" className="text-sm font-medium">Required Skills <span className="text-destructive">*</span></label>
                                        <button type="button" className="text-xs font-medium text-primary hover:underline" onClick={() => addSuggestions('skills', suggestedSkills)}>✧ Recommend</button>
                                    </div>
                                    <Input id="skills" value={form.skills} onChange={(event) => updateField('skills', event.target.value)} placeholder="React, Node.js, communication" />
                                    <p className="mt-1.5 text-xs text-muted-foreground">Select or enter skills, separated by commas. Candidates will be matched against these.</p>
                                </div>
                                <div>
                                    <div className="mb-2 flex items-center justify-between gap-3">
                                        <label htmlFor="tags" className="text-sm font-medium">Tags</label>
                                        <button type="button" className="text-xs font-medium text-primary hover:underline" onClick={() => addSuggestions('tags', suggestedTags)}>✧ Recommend</button>
                                    </div>
                                    <Input id="tags" value={form.tags} onChange={(event) => updateField('tags', event.target.value)} placeholder="Add tags..." />
                                    <p className="mt-1.5 text-xs text-muted-foreground">Keywords that improve job discoverability. Separate tags with commas.</p>
                                </div>
                            </div>
                        </section>

                        <section className={formCardClass} aria-labelledby="location-heading">
                            <div className="mb-5 flex items-center gap-2">
                                <MapPin aria-hidden="true" className="size-4 text-muted-foreground" />
                                <h2 id="location-heading" className="font-semibold">Location</h2>
                            </div>
                            <div className="grid gap-5 sm:grid-cols-2">
                                <div>
                                    <label htmlFor="city" className={fieldLabelClass}>City <span className="text-destructive">*</span></label>
                                    <Input id="city" value={form.city} onChange={(event) => updateField('city', event.target.value)} placeholder="San Francisco" />
                                </div>
                                <div>
                                    <label htmlFor="state" className={fieldLabelClass}>State / Region</label>
                                    <Input id="state" value={form.state} onChange={(event) => updateField('state', event.target.value)} placeholder="California" />
                                </div>
                                <div>
                                    <label htmlFor="country" className={fieldLabelClass}>Country</label>
                                    <Input id="country" value={form.country} onChange={(event) => updateField('country', event.target.value)} placeholder="United States" />
                                </div>
                                <div>
                                    <label htmlFor="zipCode" className={fieldLabelClass}>Zip Code</label>
                                    <Input id="zipCode" value={form.zipCode} onChange={(event) => updateField('zipCode', event.target.value)} placeholder="94105" />
                                </div>
                                <div className="sm:col-span-2">
                                    <label htmlFor="address" className={fieldLabelClass}>Full Address</label>
                                    <Input id="address" value={form.address} onChange={(event) => updateField('address', event.target.value)} placeholder="Street address, suite, or office location" />
                                </div>
                            </div>
                        </section>

                        <section className={formCardClass} aria-labelledby="salary-heading">
                            <div className="mb-5 flex items-center gap-2">
                                <DollarSign aria-hidden="true" className="size-4 text-muted-foreground" />
                                <h2 id="salary-heading" className="font-semibold">Salary & Compensation</h2>
                            </div>
                            <div className="mb-4 flex flex-col gap-3 rounded-lg bg-muted/50 p-3 sm:flex-row sm:items-center sm:justify-between">
                                <p className="text-xs text-muted-foreground">AI can estimate a competitive salary range for this role.</p>
                                <button type="button" className="shrink-0 text-left text-xs font-medium text-primary hover:underline sm:text-right" onClick={suggestSalary}>✧ Suggest Salary</button>
                            </div>
                            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                                <div>
                                    <label htmlFor="minSalary" className={fieldLabelClass}>Minimum Salary <span className="text-destructive">*</span></label>
                                    <Input id="minSalary" type="number" min="0" value={form.minSalary} onChange={(event) => updateField('minSalary', event.target.value)} placeholder="e.g. 80000" />
                                </div>
                                <div>
                                    <label htmlFor="maxSalary" className={fieldLabelClass}>Maximum Salary</label>
                                    <Input id="maxSalary" type="number" min="0" value={form.maxSalary} onChange={(event) => updateField('maxSalary', event.target.value)} placeholder="e.g. 120000" />
                                </div>
                                <div>
                                    <label htmlFor="currency" className={fieldLabelClass}>Currency</label>
                                    {renderSelect('currency', 'Select currency', currencies)}
                                </div>
                                <div className="sm:col-span-2 lg:col-span-3">
                                    <label htmlFor="salaryPeriod" className={fieldLabelClass}>Salary Period</label>
                                    {renderSelect('salaryPeriod', 'Select period', salaryPeriods)}
                                </div>
                                <div className="flex flex-col gap-3 sm:col-span-2 lg:col-span-3">
                                    <label className="flex items-center gap-2 text-sm">
                                        <Checkbox checked={form.salaryNegotiable} onCheckedChange={(checked) => updateField('salaryNegotiable', checked === true)} />
                                        Salary is negotiable
                                    </label>
                                    <label className="flex items-center gap-2 text-sm">
                                        <Checkbox checked={form.salaryDisclosed} onCheckedChange={(checked) => updateField('salaryDisclosed', checked === true)} />
                                        Show salary on listing (uncheck to display “Competitive”)
                                    </label>
                                </div>
                            </div>
                        </section>

                        <section className={formCardClass} aria-labelledby="posting-settings-heading">
                            <div className="mb-5 flex items-center gap-2">
                                <Settings2 aria-hidden="true" className="size-4 text-muted-foreground" />
                                <h2 id="posting-settings-heading" className="font-semibold">Posting Settings</h2>
                            </div>
                            <div className="grid gap-5 sm:grid-cols-2">
                                <div>
                                    <label htmlFor="applicationDeadline" className={fieldLabelClass}>Application Deadline</label>
                                    <Input id="applicationDeadline" type="date" value={form.applicationDeadline} onChange={(event) => updateField('applicationDeadline', event.target.value)} />
                                    <p className="mt-1.5 text-xs text-muted-foreground">Last date to apply.</p>
                                </div>
                                <div>
                                    <label htmlFor="expiresAt" className={fieldLabelClass}>Posting Expires At</label>
                                    <Input id="expiresAt" type="date" value={form.expiresAt} onChange={(event) => updateField('expiresAt', event.target.value)} />
                                    <p className="mt-1.5 text-xs text-muted-foreground">Job auto-expires on this date.</p>
                                </div>
                            </div>
                        </section>
                    </div>

                    <aside className="space-y-5 xl:sticky xl:top-6">
                        <section className={formCardClass} aria-labelledby="publish-heading">
                            <h2 id="publish-heading" className="font-semibold">Publish Job</h2>
                            <div className="mt-4 space-y-2">
                                <Button type="submit" className="w-full">
                                    <Sparkles aria-hidden="true" className="size-4" />
                                    Publish Now
                                </Button>
                                <Button type="button" variant="outline" className="w-full" onClick={() => saveJob('Draft')}>
                                    Save as Draft
                                </Button>
                            </div>
                            <div className="mt-5 space-y-2 border-t pt-4 text-xs">
                                <div className="flex items-center justify-between gap-3">
                                    <span className="text-muted-foreground">Status after save</span>
                                    <span className="rounded-full bg-amber-50 px-2 py-1 font-medium text-amber-700">Draft</span>
                                </div>
                                <div className="flex items-center justify-between gap-3">
                                    <span className="text-muted-foreground">Status after publish</span>
                                    <span className="rounded-full bg-emerald-50 px-2 py-1 font-medium text-emerald-700">Open</span>
                                </div>
                            </div>
                        </section>

                        <section className={formCardClass} aria-labelledby="checklist-heading">
                            <div className="flex items-center justify-between gap-3">
                                <h2 id="checklist-heading" className="font-semibold">Completion Checklist</h2>
                                <span className="text-xs tabular-nums text-muted-foreground">{completedFields}/{checklistFields.length}</span>
                            </div>
                            <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-muted" role="progressbar" aria-valuemin={0} aria-valuemax={checklistFields.length} aria-valuenow={completedFields}>
                                <div className="h-full rounded-full bg-primary transition-all" style={{ width: `${(completedFields / checklistFields.length) * 100}%` }} />
                            </div>
                            <ul className="mt-4 space-y-3 text-xs">
                                {checklistFields.map(([key, label]) => {
                                    const complete = Boolean(form[key]?.trim())
                                    return (
                                        <li key={key} className="flex items-center justify-between gap-3">
                                            <span className="text-muted-foreground">{label}</span>
                                            {complete ? (
                                                <span className="inline-flex items-center gap-1 font-medium text-emerald-700"><Check aria-hidden="true" className="size-3.5" />Done</span>
                                            ) : (
                                                <span className="font-medium text-rose-600">Required</span>
                                            )}
                                        </li>
                                    )
                                })}
                            </ul>
                        </section>

                        <section className="rounded-xl border border-blue-100 bg-blue-50/70 p-5 dark:border-blue-900 dark:bg-blue-950/30" aria-labelledby="tips-heading">
                            <div className="flex items-center gap-2">
                                <CircleHelp aria-hidden="true" className="size-4 text-blue-700 dark:text-blue-300" />
                                <h2 id="tips-heading" className="text-sm font-semibold text-blue-950 dark:text-blue-100">Pro Tips</h2>
                            </div>
                            <ul className="mt-3 list-disc space-y-2 pl-4 text-xs leading-relaxed text-blue-900/80 dark:text-blue-100/80">
                                <li>Include a salary range to attract more applicants.</li>
                                <li>Add 5–10 key skills for accurate AI screening.</li>
                                <li>Clear responsibilities make a better candidate fit.</li>
                                <li>Set a deadline to create urgency.</li>
                            </ul>
                        </section>
                    </aside>
                </div>

                {(errorMessage || saveMessage) && (
                    <p role={errorMessage ? 'alert' : 'status'} className={`mt-5 rounded-lg border px-4 py-3 text-sm ${errorMessage ? 'border-destructive/30 bg-destructive/5 text-destructive' : 'border-emerald-200 bg-emerald-50 text-emerald-800'}`}>
                        {errorMessage || saveMessage}
                    </p>
                )}
            </form>
        </div>
    )
}

export default CreateJob
