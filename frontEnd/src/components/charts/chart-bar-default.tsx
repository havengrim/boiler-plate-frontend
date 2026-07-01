"use client"

import { TrendingUp } from "lucide-react"
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts"

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from '@/components/ui/chart'

const chartData = [
  { month: "Jan", requests: 12 },
  { month: "Feb", requests: 19 },
  { month: "Mar", requests: 27 },
  { month: "Apr", requests: 8 },
  { month: "May", requests: 15 },
  { month: "Jun", requests: 22 },
  { month: "Jul", requests: 18 },
  { month: "Aug", requests: 24 },
  { month: "Sep", requests: 11 },
  { month: "Oct", requests: 30 },
  { month: "Nov", requests: 14 },
  { month: "Dec", requests: 20 },
]

const chartConfig = {
  requests: {
    label: "Requests",
    color: "#2563eb",
  },
} satisfies ChartConfig

const total = chartData.reduce((sum, d) => sum + d.requests, 0)

export function ChartBarDefault() {
  return (
    <Card className="flex flex-col border-0 bg-white">
      <CardHeader>
        <CardTitle>Monthly Request Summary</CardTitle>
        <CardDescription>Requests submitted per month — 2026</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="max-h-62.5 w-full">
          <BarChart accessibilityLayer data={chartData}>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="month"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
            />
            <YAxis
              tickLine={false}
              axisLine={false}
              allowDecimals={false}
              tickMargin={8}
              width={28}
            />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel={false} />}
            />
            <Bar dataKey="requests" fill="#2563eb" radius={8} />
          </BarChart>
        </ChartContainer>
      </CardContent>
      <CardFooter className="flex-col items-start gap-2 text-sm">
        <div className="flex gap-2 leading-none font-medium">
          {total} total requests this year <TrendingUp className="h-4 w-4" />
        </div>
        <div className="leading-none text-muted-foreground">
          Showing monthly request volume for 2026
        </div>
      </CardFooter>
    </Card>
  )
}
