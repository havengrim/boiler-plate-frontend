"use client"

import * as React from "react"
import { Label, Pie, PieChart } from "recharts"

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
  count: {
    label: "Requests",
  },
  approved: {
    label: "Approved",
    color: "#2563eb",
  },
  forReview: {
    label: "For Review",
    color: "#93c5fd",
  },
  denied: {
    label: "Denied",
    color: "#e2e8f0",
  },
} satisfies ChartConfig

export function ChartPieDonutText() {
  const { chartData, completionPct, total } = React.useMemo(() => {
    let approved = 0, forReview = 0, denied = 0
    for (const r of requests) {
      if (r.status === "Approved") approved++
      else if (r.status === "For Review") forReview++
      else denied++
    }
    const total = requests.length
    return {
      chartData: [
        { status: "approved",  count: approved,  fill: "#2563eb" },
        { status: "forReview", count: forReview, fill: "#93c5fd" },
        { status: "denied",    count: denied,    fill: "#e2e8f0" },
      ],
      completionPct: total > 0 ? Math.round((approved / total) * 100) : 0,
      total,
    }
  }, [])

  return (
    <Card className="flex flex-col border-0 bg-white h-full">
      <CardHeader className="items-center pb-0">
        <CardTitle>Request Completion Rate</CardTitle>
        <CardDescription>Approved vs. pending vs. denied</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 pb-0">
        <ChartContainer
          config={chartConfig}
          className="mx-auto aspect-square max-h-62.5"
        >
          <PieChart>
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel />}
            />
            <Pie
              data={chartData}
              dataKey="count"
              nameKey="status"
              innerRadius={60}
              strokeWidth={5}
            >
              <Label
                content={({ viewBox }) => {
                  if (viewBox && "cx" in viewBox && "cy" in viewBox) {
                    return (
                      <text
                        x={viewBox.cx}
                        y={viewBox.cy}
                        textAnchor="middle"
                        dominantBaseline="middle"
                      >
                        <tspan
                          x={viewBox.cx}
                          y={viewBox.cy}
                          className="fill-foreground text-3xl font-bold"
                        >
                          {completionPct}%
                        </tspan>
                        <tspan
                          x={viewBox.cx}
                          y={(viewBox.cy || 0) + 24}
                          className="fill-muted-foreground"
                        >
                          Completed
                        </tspan>
                      </text>
                    )
                  }
                }}
              />
            </Pie>
          </PieChart>
        </ChartContainer>
      </CardContent>
      <CardFooter className="flex-col gap-2 text-sm">
        <div className="flex items-center gap-2 leading-none font-medium">
          {completionPct}% of {total} requests approved
        </div>
        <div className="leading-none text-muted-foreground">
          Based on all submitted vehicle requests
        </div>
      </CardFooter>
    </Card>
  )
}
