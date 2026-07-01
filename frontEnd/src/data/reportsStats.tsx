import React from 'react'
import { Clipboard, Truck, XCircle, CircleCheck } from 'lucide-react'

export type Report = {
  id: string
  title: string
  count: number
  icon?: React.ReactNode
}

export const reports: Report[] = [
  {
    id: '1',
    title: 'Requested',
    count: 3,
    icon: <Clipboard className="w-6 h-6 text-blue-700  sm:w-8 sm:h-8" />,
  },
  {
    id: '2',
    title: 'On Going',
    count: 5,
    icon: <Truck className="w-6 h-6 text-blue-700  sm:w-8 sm:h-8" />,
  },
  {
    id: '3',
    title: 'Completed',
    count: 1,
    icon: <CircleCheck className="w-6 h-6 text-blue-700  sm:w-8 sm:h-8" />,
  },
  {
    id: '4',
    title: 'Denied',
    count: 0,
    icon: <XCircle className="w-6 h-6 text-blue-700  sm:w-8 sm:h-8" />,
  },
]

export default reports
