import { useEffect, useState } from 'react'
import {
    BadgeCheck,
    Building2,
    CheckCircle2,
    CircleX,
    Globe2,
    Link2,
    Mail,
    MapPin,
    Phone,
    Save,
    X,
} from 'lucide-react'
import { Badge } from '../../../components/ui/badge'
import { Button } from '../../../components/ui/button'
import { Input } from '../../../components/ui/input'
import { Textarea } from '../../../components/ui/textarea'
import { jobs } from '../../user/jobs/DummyJobs'

const STORAGE_KEY = 'employer-company-profile'
const employerId = 1

const sourceCompany = jobs.find((job) => Number(job.employerId) === employerId)?.company ?? {}

const defaultProfile = {
    name: 'Zosh Technologies Pvt Ltd',
    tagline: 'Building scalable microservices & modern web apps',
    description: 'Zosh Technologies is a software company focused on building high-performance, scalable microservices architectures, SaaS platforms, and developer-focused products.',
    logoUrl: sourceCompany.logoUrl ?? '',
    coverImageUrl: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1800&q=85',
    website: 'https://www.zosh.com',
    email: 'contact@zosh.com',
    phone: sourceCompany.phone ?? '+91 9876543210',
    industryType: sourceCompany.industryType ?? 'TECHNOLOGY',
    companyType: sourceCompany.companyType ?? 'PRIVATE',
    companySize: sourceCompany.companySize ?? 'MEDIUM',
    foundedYear: 2022,
    isVerified: true,
    status: 'ACTIVE',
    socialLinks: sourceCompany.socialLinks ?? [],
}

const loadProfile = () => {
    try {
        const saved = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || 'null')
        return saved ? { ...defaultProfile, ...saved } : defaultProfile
    } catch {
        return defaultProfile
    }
}

const fieldClass = 'mb-2 block text-xs font-medium text-muted-foreground'
const sectionEyebrowClass = 'mb-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground'

const socialIcons = {
    LINKEDIN: Link2,
    TWITTER: Link2,
    WEBSITE: Globe2,
    GITHUB: Link2,
    INSTAGRAM: Link2,
}

const CompanyProfile = () => {
    const [profile, setProfile] = useState(loadProfile)
    const [activeTab, setActiveTab] = useState('basic')
    const [toast, setToast] = useState(null)

    useEffect(() => {
        if (!toast) return undefined

        const timeoutId = window.setTimeout(() => setToast(null), 4500)
        return () => window.clearTimeout(timeoutId)
    }, [toast])

    const updateField = (field, value) => {
        setProfile((current) => ({ ...current, [field]: value }))
        setToast(null)
    }

    const updateSocialLink = (index, field, value) => {
        setProfile((current) => ({
            ...current,
            socialLinks: current.socialLinks.map((link, linkIndex) => (
                linkIndex === index ? { ...link, [field]: value } : link
            )),
        }))
        setToast(null)
    }

    const addSocialLink = () => {
        setProfile((current) => ({
            ...current,
            socialLinks: [...current.socialLinks, { platform: 'LINKEDIN', url: '' }],
        }))
        setToast(null)
    }

    const removeSocialLink = (index) => {
        setProfile((current) => ({
            ...current,
            socialLinks: current.socialLinks.filter((_, linkIndex) => linkIndex !== index),
        }))
        setToast(null)
    }

    const saveProfile = (event) => {
        event.preventDefault()
        try {
            window.localStorage.setItem(STORAGE_KEY, JSON.stringify(profile))
            setToast({
                type: 'success',
                title: 'Changes saved',
                description: 'Your company profile has been updated successfully.',
            })
        } catch {
            setToast({
                type: 'error',
                title: 'Changes not saved',
                description: 'Unable to save your profile. Check your browser storage settings and try again.',
            })
        }
    }

    const formatEnum = (value = '') => value.toLowerCase().replaceAll('_', ' ')
        .replace(/\b\w/g, (letter) => letter.toUpperCase())

    return (
        <main className="mx-auto w-full max-w-7xl space-y-5 pb-10" aria-labelledby="company-profile-heading">
            <header>
                <h1 id="company-profile-heading" className="text-2xl font-bold tracking-tight sm:text-3xl">Company Profile</h1>
                <p className="mt-1 text-sm text-muted-foreground">Manage your company information and branding.</p>
            </header>

            <section className="overflow-hidden rounded-2xl border bg-card shadow-sm" aria-label="Company overview">
                <div className="relative h-36 bg-slate-800 sm:h-48">
                    {profile.coverImageUrl && (
                        <img
                            src={profile.coverImageUrl}
                            alt=""
                            className="size-full object-cover"
                            onError={(event) => { event.currentTarget.style.display = 'none' }}
                        />
                    )}
                    <div className="absolute inset-0 bg-linear-to-t from-slate-950/45 to-transparent" />
                </div>
                <div className="relative px-5 pb-5 sm:px-7">
                    <div className="-mt-10 flex size-20 items-center justify-center overflow-hidden rounded-xl border-4 border-card bg-white shadow-sm sm:-mt-12 sm:size-24">
                        {profile.logoUrl ? (
                            <img src={profile.logoUrl} alt={`${profile.name} logo`} className="size-full object-cover" />
                        ) : (
                            <Building2 aria-hidden="true" className="size-9 text-slate-500" />
                        )}
                    </div>
                    <div className="mt-4 flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                        <div className="min-w-0">
                            <div className="mb-2 flex flex-wrap items-center gap-2">
                                <Badge variant="outline" className="gap-1 border-emerald-200 bg-emerald-50 text-emerald-700">
                                    <span className="size-1.5 rounded-full bg-emerald-500" />Active
                                </Badge>
                                {profile.isVerified && (
                                    <Badge variant="outline" className="gap-1 border-blue-200 bg-blue-50 text-blue-700">
                                        <BadgeCheck aria-hidden="true" className="size-3.5" />Verified
                                    </Badge>
                                )}
                            </div>
                            <h2 className="truncate text-lg font-bold sm:text-xl">{profile.name || 'Your company name'}</h2>
                            <p className="mt-1 text-sm text-muted-foreground">{profile.tagline || 'Add a short company tagline'}</p>
                            <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs uppercase tracking-wide text-muted-foreground">
                                <span>{formatEnum(profile.industryType)}</span>
                                <span aria-hidden="true">·</span>
                                <span>{formatEnum(profile.companyType)}</span>
                                <span aria-hidden="true">·</span>
                                <span>{formatEnum(profile.companySize)} company</span>
                                <span aria-hidden="true">·</span>
                                <span>Est. {profile.foundedYear || '—'}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <div className="flex gap-2 border-b" role="tablist" aria-label="Company profile sections">
                <button
                    type="button"
                    role="tab"
                    aria-selected={activeTab === 'basic'}
                    onClick={() => setActiveTab('basic')}
                    className={`inline-flex items-center gap-2 border-b-2 px-3 py-3 text-sm font-medium transition-colors ${activeTab === 'basic' ? 'border-primary text-foreground' : 'border-transparent text-muted-foreground hover:text-foreground'}`}
                >
                    <Building2 aria-hidden="true" className="size-4" />Basic Info
                </button>
                <button
                    type="button"
                    role="tab"
                    aria-selected={activeTab === 'social'}
                    onClick={() => setActiveTab('social')}
                    className={`inline-flex items-center gap-2 border-b-2 px-3 py-3 text-sm font-medium transition-colors ${activeTab === 'social' ? 'border-primary text-foreground' : 'border-transparent text-muted-foreground hover:text-foreground'}`}
                >
                    <Link2 aria-hidden="true" className="size-4" />Social Links
                    <span className="text-xs text-muted-foreground">{profile.socialLinks.length}</span>
                </button>
            </div>

            <form onSubmit={saveProfile}>
                {activeTab === 'basic' ? (
                    <section className="rounded-xl border bg-card p-5 shadow-sm sm:p-7" role="tabpanel" aria-label="Basic Information">
                        <h2 className="text-lg font-semibold">Basic Information</h2>
                        <div className="mt-6 space-y-6">
                            <fieldset className="space-y-4">
                                <legend className={sectionEyebrowClass}>Identity</legend>
                                <div className="grid gap-4 md:grid-cols-2">
                                    <div>
                                        <label htmlFor="company-name" className={fieldClass}>Company Name <span className="text-destructive">*</span></label>
                                        <Input id="company-name" required value={profile.name} onChange={(event) => updateField('name', event.target.value)} />
                                    </div>
                                    <div>
                                        <label htmlFor="company-tagline" className={fieldClass}>Tagline</label>
                                        <Input id="company-tagline" value={profile.tagline} onChange={(event) => updateField('tagline', event.target.value)} placeholder="A short line about your company" />
                                    </div>
                                </div>
                                <div>
                                    <label htmlFor="company-description" className={fieldClass}>Description</label>
                                    <Textarea id="company-description" rows={4} value={profile.description} onChange={(event) => updateField('description', event.target.value)} placeholder="Tell candidates about your company..." />
                                </div>
                                <div className="grid gap-4 md:grid-cols-2">
                                    <div>
                                        <label htmlFor="company-logo" className={fieldClass}>Logo URL</label>
                                        <Input id="company-logo" type="url" value={profile.logoUrl} onChange={(event) => updateField('logoUrl', event.target.value)} placeholder="https://example.com/logo.png" />
                                    </div>
                                    <div>
                                        <label htmlFor="company-cover" className={fieldClass}>Cover Image URL</label>
                                        <Input id="company-cover" type="url" value={profile.coverImageUrl} onChange={(event) => updateField('coverImageUrl', event.target.value)} placeholder="https://example.com/cover.jpg" />
                                    </div>
                                </div>
                            </fieldset>

                            <fieldset className="space-y-4 border-t pt-5">
                                <legend className={sectionEyebrowClass}>Contact & Web</legend>
                                <div className="grid gap-4 md:grid-cols-3">
                                    <div>
                                        <label htmlFor="company-website" className={fieldClass}><Globe2 className="mr-1 inline size-3.5" />Website</label>
                                        <Input id="company-website" type="url" value={profile.website} onChange={(event) => updateField('website', event.target.value)} placeholder="https://example.com" />
                                    </div>
                                    <div>
                                        <label htmlFor="company-email" className={fieldClass}><Mail className="mr-1 inline size-3.5" />Company Email</label>
                                        <Input id="company-email" type="email" value={profile.email} onChange={(event) => updateField('email', event.target.value)} placeholder="hello@example.com" />
                                    </div>
                                    <div>
                                        <label htmlFor="company-phone" className={fieldClass}><Phone className="mr-1 inline size-3.5" />Phone</label>
                                        <Input id="company-phone" type="tel" value={profile.phone} onChange={(event) => updateField('phone', event.target.value)} placeholder="+1 555 000 0000" />
                                    </div>
                                </div>
                            </fieldset>

                            <fieldset className="space-y-4 border-t pt-5">
                                <legend className={sectionEyebrowClass}>Company Details</legend>
                                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                                    <div>
                                        <label htmlFor="company-industry" className={fieldClass}>Industry</label>
                                        <Input id="company-industry" value={profile.industryType} onChange={(event) => updateField('industryType', event.target.value)} />
                                    </div>
                                    <div>
                                        <label htmlFor="company-type" className={fieldClass}>Company Type</label>
                                        <Input id="company-type" value={profile.companyType} onChange={(event) => updateField('companyType', event.target.value)} />
                                    </div>
                                    <div>
                                        <label htmlFor="company-size" className={fieldClass}>Company Size</label>
                                        <Input id="company-size" value={profile.companySize} onChange={(event) => updateField('companySize', event.target.value)} />
                                    </div>
                                    <div>
                                        <label htmlFor="founded-year" className={fieldClass}>Founded Year</label>
                                        <Input id="founded-year" type="number" min="1800" max={new Date().getFullYear()} value={profile.foundedYear} onChange={(event) => updateField('foundedYear', event.target.value)} />
                                    </div>
                                </div>
                            </fieldset>

                            <div className="flex flex-col-reverse items-start justify-between gap-3 border-t pt-5 sm:flex-row sm:items-center">
                                <p className="text-sm text-muted-foreground">
                                    <MapPin aria-hidden="true" className="mr-1 inline size-4" />Company details are shown to candidates on your job listings.
                                </p>
                                <Button type="submit" className="w-full sm:w-auto"><Save aria-hidden="true" className="size-4" />Save Changes</Button>
                            </div>
                        </div>
                    </section>
                ) : (
                    <section className="rounded-xl border bg-card p-5 shadow-sm sm:p-7" role="tabpanel" aria-label="Social Links">
                        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                            <div>
                                <h2 className="text-lg font-semibold">Social Links</h2>
                                <p className="mt-1 text-sm text-muted-foreground">Add links to help candidates learn more about your company.</p>
                            </div>
                            <Button type="button" variant="outline" onClick={addSocialLink}>Add social link</Button>
                        </div>

                        <div className="mt-6 space-y-4">
                            {profile.socialLinks.map((socialLink, index) => {
                                const Icon = socialIcons[socialLink.platform] ?? Link2
                                return (
                                    <div key={`${socialLink.platform}-${index}`} className="grid gap-3 rounded-lg border p-4 sm:grid-cols-[minmax(140px,0.65fr)_minmax(0,1.5fr)_auto] sm:items-end">
                                        <div>
                                            <label htmlFor={`social-platform-${index}`} className={fieldClass}>Platform</label>
                                            <select
                                                id={`social-platform-${index}`}
                                                value={socialLink.platform}
                                                onChange={(event) => updateSocialLink(index, 'platform', event.target.value)}
                                                className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/40"
                                            >
                                                {['LINKEDIN', 'TWITTER', 'INSTAGRAM', 'GITHUB', 'WEBSITE'].map((platform) => (
                                                    <option key={platform} value={platform}>{formatEnum(platform)}</option>
                                                ))}
                                            </select>
                                        </div>
                                        <div>
                                            <label htmlFor={`social-url-${index}`} className={fieldClass}>URL</label>
                                            <div className="relative">
                                                <Icon aria-hidden="true" className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                                                <Input id={`social-url-${index}`} type="url" className="pl-9" value={socialLink.url} onChange={(event) => updateSocialLink(index, 'url', event.target.value)} placeholder="https://..." />
                                            </div>
                                        </div>
                                        <Button type="button" variant="ghost" className="text-destructive hover:text-destructive" onClick={() => removeSocialLink(index)}>Remove</Button>
                                    </div>
                                )
                            })}
                            {profile.socialLinks.length === 0 && (
                                <div className="rounded-lg border border-dashed px-5 py-10 text-center">
                                    <Link2 aria-hidden="true" className="mx-auto size-7 text-muted-foreground/60" />
                                    <p className="mt-2 text-sm font-medium">No social links yet</p>
                                    <p className="mt-1 text-sm text-muted-foreground">Add your first company profile link above.</p>
                                </div>
                            )}
                        </div>
                        <div className="mt-6 flex justify-end border-t pt-5">
                            <Button type="submit" className="w-full sm:w-auto"><Save aria-hidden="true" className="size-4" />Save Changes</Button>
                        </div>
                    </section>
                )}
            </form>

            {toast && (
                <div
                    role={toast.type === 'error' ? 'alert' : 'status'}
                    aria-live={toast.type === 'error' ? 'assertive' : 'polite'}
                    className="fixed bottom-5 right-5 z-50 flex w-[calc(100%-2.5rem)] max-w-sm items-start gap-3 rounded-xl border bg-card p-4 text-card-foreground shadow-xl ring-1 ring-foreground/10"
                >
                    {toast.type === 'success' ? (
                        <CheckCircle2 aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-emerald-600" />
                    ) : (
                        <CircleX aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-destructive" />
                    )}
                    <div className="min-w-0 flex-1">
                        <p className="text-sm font-semibold">{toast.title}</p>
                        <p className="mt-1 text-sm text-muted-foreground">{toast.description}</p>
                    </div>
                    <button
                        type="button"
                        aria-label="Dismiss notification"
                        onClick={() => setToast(null)}
                        className="-mr-1 -mt-1 rounded-md p-1 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                        <X aria-hidden="true" className="size-4" />
                    </button>
                </div>
            )}
        </main>
    )
}

export default CompanyProfile
