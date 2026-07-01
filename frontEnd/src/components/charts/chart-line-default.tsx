"use client"

import { TrendingUp } from "lucide-react"
import { CartesianGrid, Line, LineChart, XAxis, YAxis } from "recharts"
import { useMemo } from "react"

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"
import { requests } from "@/data/request"

const chartConfig = {
  requests: {
    label: "Requests",
    color: "#2563eb",
  },
} satisfies ChartConfig

export function ChartLineDefault() {
  const chartData = useMemo(() => {
    const map: Record<string, number> = {}
    for (const r of requests) {
      const day = new Date(r.dateFrom).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
      map[day] = (map[day] ?? 0) + 1
    }
    return Object.entries(map)
      .sort((a, b) => new Date(a[0]).getTime() - new Date(b[0]).getTime())
      .map(([day, count]) => ({ day, requests: count }))
  }, [])

  const total = requests.length

  return (
    <Card className="flex flex-col h-full border-0 bg-white">
      <CardHeader>
        <CardTitle>Daily Request Summary</CardTitle>
        <CardDescription>Requests submitted per day — March 2026</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="max-h-64 w-full">
          <LineChart
            accessibilityLayer
            data={chartData}
            margin={{ left: 12, right: 12 }}
          >
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="day"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              tickFormatter={(value) => value}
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
            <Line
              dataKey="requests"
              type="natural"
              stroke="#2563eb"
              strokeWidth={2}
              dot={{ fill: "#2563eb", r: 3 }}
              activeDot={{ r: 5 }}
            />
          </LineChart>
        </ChartContainer>
      </CardContent>
      <CardFooter className="flex-col items-start gap-2 text-sm">
        <div className="flex gap-2 leading-none font-medium">
          {total} total requests this month <TrendingUp className="h-4 w-4" />
        </div>
        <div className="leading-none text-muted-foreground">
          Showing daily request volume for March 2026
        </div>
      </CardFooter>
    </Card>
  )
}
