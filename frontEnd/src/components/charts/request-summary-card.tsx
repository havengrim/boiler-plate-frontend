import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { requests } from "@/data/request"

function getSectionSummary() {
  const map: Record<string, number> = {}
  for (const r of requests) {
    const dept = r.department ?? 'Unknown'
    map[dept] = (map[dept] ?? 0) + 1
  }
  return Object.entries(map)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6)
    .map(([label, value]) => ({ label, value }))
}

export function RequestSummaryCard() {
  const sections = getSectionSummary()

  return (
    <Card className="flex flex-col h-full border-0 bg-white shadow-sm">
      <CardHeader className="pb-3">
        <CardTitle className="text-base font-semibold">Requests by Section</CardTitle>
        <CardDescription className="text-sm text-gray-500">
          Total {requests.length} requests across {sections.length} sections
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 gap-x-6 gap-y-4">
          {sections.map((item) => (
            <div key={item.label} className="flex items-center gap-2">
              <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-700 text-sm font-semibold text-white">
                {item.value}
              </span>
              <span className="text-sm text-gray-600">{item.label}</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
