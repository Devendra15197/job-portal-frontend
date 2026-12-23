import { Card, CardTitle, CardHeader, CardContent } from '../../../components/ui/card'
import { Link } from 'react-router-dom'
import { Button } from '../../../components/ui/button'
import { ArrowRight } from 'lucide-react'
import ApplicationTable from '../Applications/ApplicationTable'
import { applications } from '../../user/Applications/dummyApplications'

const recent = [...applications]
    .sort((first, second) => new Date(second.appliedAt) - new Date(first.appliedAt))
    .slice(0, 4)

const RecentApplicationsTable = () => {
    return (
        <Card>
            <CardHeader className={'flex flex-row items-center justify-between py-2'}>
                <CardTitle>Recent Applications</CardTitle>
                <Link to="/employer/applications">
                    <Button variant='ghost'>
                        View All <ArrowRight />
                    </Button>
                </Link>
            </CardHeader>
            <CardContent>
                <ApplicationTable applications={recent} isFullMode={false} />
            </CardContent>
        </Card>
    )
}

export default RecentApplicationsTable
