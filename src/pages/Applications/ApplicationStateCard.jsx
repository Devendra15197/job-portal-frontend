import React from 'react'
import { Card, CardContent } from '../../components/ui/card'

const ApplicationStateCard = ({ label, value, icon, color }) => {
    const Ico = icon
    return (
        <Card className={'border-0 shadow-sm'}>
            <CardContent className={'p-4 flex items-center gap-3'}>
                <div className={'flex items-center gap-3'}>
                    <Ico className={`w-6 h-6 ${color}`} />
                    <div>
                        <p className=''>{value}</p>
                        <p>{label}</p>
                    </div>
                </div>
            </CardContent>
        </Card> >
    )
}

export default ApplicationStateCard
