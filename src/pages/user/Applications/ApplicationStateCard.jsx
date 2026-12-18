import React from 'react'
import { Card, CardContent } from '../../../components/ui/card'

const ApplicationStateCard = ({ label, value, icon, color }) => {
    const Ico = icon
    return (
        <Card className="border-0 shadow-sm">
            <CardContent className="p-3 flex flex-row items-center gap-2">
                <div className={`h-9 w-9 rounded-lg flex items-center justify-center shrink-0 ${color}`}>
                    <Ico className="w-5 h-5" />
                </div>

                <div className="whitespace-nowrap">
                    <p className="text-lg font-bold text-slate-900">
                        {value}
                    </p>
                    <p className="text-xs text-slate-500">
                        {label}
                    </p>
                </div>
            </CardContent>
        </Card>
    )
}

export default ApplicationStateCard
