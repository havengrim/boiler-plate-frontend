import React from 'react'
import { Truck, Navigation, Clock, Wrench } from 'lucide-react'

export type Stat = {
  id: string
  title: string
  count: number
  icon?: React.ReactNode
}

export const stats: Stat[] = [
  {
    id: 'available',
    title: 'Available',
    count: 3,
    icon: <Truck className="w-5 h-5 text-white sm:w-6 sm:h-6" />,
  },
  {
    id: 'inTransit',
    title: 'In Transit',
    count: 5,
    icon: <Navigation className="w-5 h-5 text-white sm:w-6 sm:h-6" />,
  },
  {
    id: 'standby',
    title: 'On Standby',
    count: 1,
    icon: <Clock className="w-5 h-5 text-white sm:w-6 sm:h-6" />,
  },
  {
    id: 'maintenance',
    title: 'Under Maintenance',
    count: 0,
    icon: <Wrench className="w-5 h-5 text-white sm:w-6 sm:h-6" />,
  },
]

export default stats
