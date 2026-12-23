import { ArrowRight, UsersRound } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Button } from '../../../components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '../../../components/ui/card'

const insights = [
    {
        title: '15 candidates auto-shortlisted today',
        description: 'Based on AI analysis, these candidates match 90%+ of your job requirements for the Senior React Developer position.',
        dotStyle: 'bg-blue-500',
    },
    {
        title: '3 high-potential candidates need review',
        description: 'These candidates have exceptional skills but limited experience. They may be a strong fit for junior roles.',
        dotStyle: 'bg-emerald-500',
    },
    {
        title: 'Suggestion: Update job description',
        description: 'Your DevOps Engineer posting has a low application rate. Consider adjusting the salary range or requirements.',
        dotStyle: 'bg-amber-500',
    },
]

const AiScreeningInsights = () => (
    <Card aria-labelledby="ai-screening-insights-title">
        <CardHeader className="grid-cols-[auto_1fr] items-center gap-3">
            <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-violet-100 text-violet-700">
                <UsersRound aria-hidden="true" className="size-4" />
            </div>
            <CardTitle id="ai-screening-insights-title" className="text-base font-semibold">
                AI Screening Insights
            </CardTitle>
        </CardHeader>
        <CardContent className="gap-5">
            <ul className="space-y-4">
                {insights.map(({ title, description, dotStyle }) => (
                    <li key={title} className="flex gap-3">
                        <span aria-hidden="true" className={`mt-1.5 size-2 shrink-0 rounded-full ${dotStyle}`} />
                        <div className="space-y-1">
                            <p className="text-sm font-semibold leading-5">{title}</p>
                            <p className="text-sm leading-6 text-muted-foreground">{description}</p>
                        </div>
                    </li>
                ))}
            </ul>
            <Button
                asChild
                variant="default"
                size="sm"
                className="self-start"
            >
                <Link to="/employer/ai-screening">
                    View AI Dashboard
                    <ArrowRight aria-hidden="true" className="size-4" />
                </Link>
            </Button>
        </CardContent>
    </Card>
)

export default AiScreeningInsights