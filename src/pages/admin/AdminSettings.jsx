import { useState } from 'react'
import { Bell, Globe2, LockKeyhole, Save, ShieldCheck } from 'lucide-react'
import { PageHeading } from './AdminComponents'

const initialSettings = [
    { key: 'newUsers', title: 'New user registrations', description: 'Get notified when a new account is created.', enabled: true },
    { key: 'companyReviews', title: 'Company reviews', description: 'Get notified when a company is waiting for approval.', enabled: true },
    { key: 'systemAlerts', title: 'System alerts', description: 'Receive important security and service updates.', enabled: false },
]

function Toggle({ checked, onChange, label }) {
    return <button type="button" role="switch" aria-checked={checked} aria-label={label} onClick={onChange} className={`relative h-6 w-11 rounded-full transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-indigo-500/20 ${checked ? 'bg-indigo-600' : 'bg-slate-200'}`}><span className={`absolute top-0.5 size-5 rounded-full bg-white shadow-sm transition-transform ${checked ? 'translate-x-5.5' : 'translate-x-0.5'}`} /></button>
}

export default function AdminSettings() {
    const [settings, setSettings] = useState(initialSettings)
    const [saved, setSaved] = useState(false)
    const toggleSetting = (key) => {
        setSaved(false)
        setSettings((current) => current.map((setting) => setting.key === key ? { ...setting, enabled: !setting.enabled } : setting))
    }
    const saveSettings = () => setSaved(true)

    return (
        <div className="mx-auto max-w-4xl">
            <PageHeading eyebrow="System" title="Settings" description="Configure platform preferences, notifications, and security." action={<button onClick={saveSettings} className="inline-flex h-10 items-center gap-2 rounded-lg bg-slate-900 px-3.5 text-xs font-medium text-white shadow-sm transition hover:bg-slate-700"><Save size={15} />Save changes</button>} />
            {saved && <p role="status" className="mb-4 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-medium text-emerald-700">Your preferences have been saved.</p>}
            <div className="space-y-5">
                <section className="overflow-hidden rounded-xl border border-slate-200/80 bg-white shadow-[0_2px_10px_rgba(15,23,42,0.025)]">
                    <div className="flex gap-3 border-b border-slate-100 px-5 py-4"><span className="flex size-9 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600"><Bell size={17} /></span><div><h2 className="text-sm font-semibold text-slate-900">Notifications</h2><p className="mt-1 text-[11px] text-slate-500">Choose which platform events you want to hear about.</p></div></div>
                    <div className="divide-y divide-slate-100 px-5">{settings.map((setting) => <div key={setting.key} className="flex items-center justify-between gap-4 py-4"><div><p className="text-xs font-medium text-slate-800">{setting.title}</p><p className="mt-1 text-[11px] text-slate-500">{setting.description}</p></div><Toggle checked={setting.enabled} onChange={() => toggleSetting(setting.key)} label={setting.title} /></div>)}</div>
                </section>
                <section className="overflow-hidden rounded-xl border border-slate-200/80 bg-white shadow-[0_2px_10px_rgba(15,23,42,0.025)]">
                    <div className="flex gap-3 border-b border-slate-100 px-5 py-4"><span className="flex size-9 items-center justify-center rounded-lg bg-teal-50 text-teal-600"><Globe2 size={17} /></span><div><h2 className="text-sm font-semibold text-slate-900">Platform preferences</h2><p className="mt-1 text-[11px] text-slate-500">Default locale and regional settings.</p></div></div>
                    <div className="grid gap-4 p-5 sm:grid-cols-2"><label className="space-y-1.5 text-xs font-medium text-slate-700">Platform name<input defaultValue="zosh hire" className="h-10 w-full rounded-lg border border-slate-200 px-3 text-xs font-normal outline-none focus:border-indigo-300 focus:ring-3 focus:ring-indigo-500/10" /></label><label className="space-y-1.5 text-xs font-medium text-slate-700">Default timezone<select defaultValue="America/Los_Angeles" className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-xs font-normal outline-none focus:border-indigo-300 focus:ring-3 focus:ring-indigo-500/10"><option value="America/Los_Angeles">Pacific Time (UTC−08:00)</option><option value="America/New_York">Eastern Time (UTC−05:00)</option><option value="Europe/London">London (UTC+00:00)</option></select></label></div>
                </section>
                <section className="flex items-center gap-4 rounded-xl border border-slate-200/80 bg-white p-5 shadow-[0_2px_10px_rgba(15,23,42,0.025)]"><span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-violet-50 text-violet-600"><LockKeyhole size={17} /></span><div className="flex-1"><h2 className="text-xs font-semibold text-slate-900">Security status</h2><p className="mt-1 text-[11px] text-slate-500">Admin account protection is enabled.</p></div><span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-semibold text-emerald-700"><ShieldCheck size={13} />Protected</span></section>
            </div>
        </div>
    )
}
