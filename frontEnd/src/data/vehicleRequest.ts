export type Request = {
  id: number
  requesterName: string
  requesterCode?: string
  department?: string
  members?: string[]
  dateFrom: string
  dateTo: string
  place: string
  purpose: string
  status: 'Approved' | 'For Review' | 'Denied' | string
  statusColor?: string
  remarks?: string
  travelTicketUrl?: string
  vehicle?: {
    makeAndModel: string
    plateNumber: string
    type: string
    status: string
    assignedUnit?: string
  }
  driver?: {
    name: string
    licenseNumber: string
    licenseExpiryDate: string
    type?: string
    status: string
  }
}

export const requests: Request[] = [
  {
    id: 1,
    requesterName: 'ANGELO GUIAO',
    requesterCode: '03-12891',
    department: 'ICTMS',
    members: [
      'ANGELO GUIAO',
      'RICARDO M. SANTOS',
      'MARIA P. LOPEZ',
      'JOHN T. DOE'
    ],
    dateFrom: '2026-02-12T08:00',
    dateTo: '2026-02-12T17:00',
    place: 'Quezon City Hall Main Administrative Building Conference Room Level 3 East Wing',
    purpose: 'System Deployment Meeting',
    status: 'Approved',
    statusColor: 'green',
    travelTicketUrl: '/sample-local-pdf.pdf',
    vehicle: { makeAndModel: 'Toyota Hiace 2019', plateNumber: 'ABC-1234', type: 'Van', status: 'Active', assignedUnit: 'ICTMS' },
    driver: { name: 'Juan Dela Cruz', licenseNumber: 'AB1234567', licenseExpiryDate: '2026-12-31', type: 'Full-time', status: 'Active' },
  },
  {
    id: 2,
    requesterName: 'MARIA L. SANTOS',
    requesterCode: '04-22134',
    department: 'HRMDD',
    members: [
      'MARIA L. SANTOS',
      'ANNA P. GARCIA',
      'SOPHIA R. LIM'
    ],
    dateFrom: '2026-01-28T09:00',
    dateTo: '2026-01-28T12:00',
    place: 'Department of Social Welfare and Development Central Office Batasan Complex Constitution Hills Quezon City',
    purpose: 'HR Policy Review',
    status: 'For Review',
    statusColor: 'yellow',
  },
  {
    id: 3,
    requesterName: 'JUAN P. DELA CRUZ',
    requesterCode: '02-99812',
    department: 'FINANCE',
    dateFrom: '2026-03-01T10:00',
    dateTo: '2026-03-01T15:00',
    place: 'Ayala Avenue Corporate Business Center Tower 2 15th Floor Board Room Makati City Metro Manila',
    purpose: 'Budget Alignment Meeting',
    status: 'Denied',
    statusColor: 'red',
  },
  {
    id: 4,
    requesterName: 'CARLA M. REYES',
    requesterCode: '05-77123',
    department: 'ICTMS',
    members: [
      'CARLA M. REYES',
      'DANIEL P. LOPEZ',
      'LUCY A. CHAN'
    ],
    dateFrom: '2026-02-05T07:00',
    dateTo: '2026-02-05T18:00',
    place: 'Clark Freeport Zone Information Technology Building Phase 2 Pampanga Philippines',
    purpose: 'IT Infrastructure Audit',
    status: 'Approved',
    statusColor: 'green',
    travelTicketUrl: '/sample-local-pdf.pdf',
    vehicle: { makeAndModel: 'Isuzu D-Max', plateNumber: 'DEF-4567', type: 'Pickup', status: 'Active', assignedUnit: 'ICTMS' },
    driver: { name: 'Ramon Reyes', licenseNumber: 'GH5556667', licenseExpiryDate: '2027-06-30', type: 'Full-time', status: 'Active' },
  },
  {
    id: 5,
    requesterName: 'RONALD D. TORRES',
    requesterCode: '06-55421',
    department: 'ADMIN',
    dateFrom: '2026-01-15T06:00',
    dateTo: '2026-01-17T18:00',
    place: 'Baguio City Government Center Multi Purpose Hall Session Road Barangay Burnham Park Area',
    purpose: 'Facility Inspection',
    status: 'For Review',
    statusColor: 'yellow',
  },
  {
    id: 6,
    requesterName: 'LIZA G. VILLANUEVA',
    requesterCode: '07-33219',
    department: 'SOCIAL SERVICES',
    members: [
      'LIZA G. VILLANUEVA',
      'RICHARD B. REYES',
      'KAREN S. ONG'
    ],
    dateFrom: '2026-03-10T08:00',
    dateTo: '2026-03-11T17:00',
    place: 'Provincial Capitol Grounds Community Outreach and Development Center Tarlac Province Region III',
    purpose: 'Community Outreach Program',
    status: 'Approved',
    statusColor: 'green',
    vehicle: { makeAndModel: 'Nissan Urvan 2021', plateNumber: 'JKL-1122', type: 'Van', status: 'Active', assignedUnit: 'Social Services' },
    driver: { name: 'Maria Santos', licenseNumber: 'CD2223334', licenseExpiryDate: '2026-09-15', type: 'Full-time', status: 'For Review' },
  },
  {
    id: 7,
    requesterName: 'MARK A. CRUZ',
    requesterCode: '08-66745',
    department: 'ICTMS',
    members: [
      'MARK A. CRUZ',
      'PAUL R. SANTIAGO',
      'JENNY L. TAN'
    ],
    dateFrom: '2026-02-20T09:00',
    dateTo: '2026-02-20T16:00',
    place: 'Pasig City Hall Annex Building Information Systems Office 4th Floor Barangay San Antonio',
    purpose: 'Network Maintenance',
    status: 'Approved',
    statusColor: 'red',
    vehicle: { makeAndModel: 'Honda Civic 2020', plateNumber: 'MNO-3344', type: 'Sedan', status: 'Active', assignedUnit: 'ICTMS' },
    driver: { name: 'Juan Dela Cruz', licenseNumber: 'AB1234567', licenseExpiryDate: '2026-12-31', type: 'Full-time', status: 'Active' },
  },
  {
    id: 8,
    requesterName: 'SOPHIA R. LIM',
    requesterCode: '09-88901',
    department: 'HRMDD',
    dateFrom: '2026-03-08T08:00',
    dateTo: '2026-03-09T17:00',
    place: 'Bonifacio Global City Training and Development Center High Street South Corporate Plaza Taguig City',
    purpose: 'Training Workshop',
    status: 'For Review',
    statusColor: 'yellow',
  },
  {
    id: 9,
    requesterName: 'DAVID K. ONG',
    requesterCode: '10-44567',
    department: 'FINANCE',
    members: [
      'DAVID K. ONG',
      'ALAN M. CO',
      'EMILY R. LO'
    ],
    dateFrom: '2026-02-18T09:00',
    dateTo: '2026-02-18T17:00',
    place: 'Ortigas Center Financial District Mega Tower Conference Hall Level 12 San Antonio Pasig City',
    purpose: 'Financial Audit',
    status: 'Approved',
    statusColor: 'green',
    vehicle: { makeAndModel: 'Ford Ranger 2022', plateNumber: 'PQR-5566', type: 'Pickup', status: 'Active', assignedUnit: 'Finance' },
    driver: { name: 'Ramon Reyes', licenseNumber: 'GH5556667', licenseExpiryDate: '2027-06-30', type: 'Full-time', status: 'Active' },
  },
  {
    id: 10,
    requesterName: 'ANNA P. GARCIA',
    requesterCode: '11-22345',
    department: 'ADMIN',
    dateFrom: '2026-01-30T08:00',
    dateTo: '2026-01-30T12:00',
    place: 'Manila City Hall Procurement and Logistics Division Office Padre Burgos Avenue Ermita Manila',
    purpose: 'Procurement Coordination',
    status: 'For Review',
    statusColor: 'yellow',
  },
  {
    id: 11,
    requesterName: 'ROBERTO N. SANTOS',
    requesterCode: '12-34567',
    department: 'ENGINEERING',
    members: [
      'ROBERTO N. SANTOS',
      'JOEL P. REYES',
      'CINDY A. TAN'
    ],
    dateFrom: '2026-03-15T07:00',
    dateTo: '2026-03-16T18:00',
    place: 'Subic Bay Freeport Zone Engineering Services Complex Building 3 Olongapo City Zambales',
    purpose: 'Infrastructure Site Inspection',
    status: 'Approved',
    statusColor: 'green',
    travelTicketUrl: '/sample-local-pdf.pdf',
    vehicle: { makeAndModel: 'Isuzu D-Max 2022', plateNumber: 'STU-7788', type: 'Pickup', status: 'Active', assignedUnit: 'Engineering' },
    driver: { name: 'Carlos Pineda', licenseNumber: 'EF3334445', licenseExpiryDate: '2027-03-31', type: 'Full-time', status: 'Active' },
  },
  {
    id: 12,
    requesterName: 'GRACE R. LIM',
    requesterCode: '13-45678',
    department: 'HRMDD',
    dateFrom: '2026-03-20T08:00',
    dateTo: '2026-03-20T17:00',
    place: 'Quezon City Sports Club Convention Hall Elliptical Road Diliman Quezon City Metro Manila',
    purpose: 'Employee Wellness Seminar',
    status: 'For Review',
    statusColor: 'yellow',
  },
  {
    id: 13,
    requesterName: 'PAUL M. SANTIAGO',
    requesterCode: '14-56789',
    department: 'FINANCE',
    members: [
      'PAUL M. SANTIAGO',
      'NINA C. FLORES'
    ],
    dateFrom: '2026-04-01T09:00',
    dateTo: '2026-04-01T14:00',
    place: 'Bureau of Internal Revenue National Office Agham Road Diliman Quezon City',
    purpose: 'Tax Compliance Review',
    status: 'Approved',
    statusColor: 'green',
    vehicle: { makeAndModel: 'Toyota Corolla 2018', plateNumber: 'VWX-9900', type: 'Sedan', status: 'Active', assignedUnit: 'Finance' },
    driver: { name: 'Grace Lim', licenseNumber: 'IJ7778889', licenseExpiryDate: '2026-08-15', type: 'Part-time', status: 'Active' },
  },
  {
    id: 14,
    requesterName: 'NIKKI A. FLORES',
    requesterCode: '15-67890',
    department: 'SOCIAL SERVICES',
    dateFrom: '2026-04-05T06:00',
    dateTo: '2026-04-07T18:00',
    place: 'Batangas City Social Welfare Center Kumintang Ibaba Batangas City Batangas Province CALABARZON',
    purpose: 'Community Livelihood Assessment',
    status: 'Denied',
    statusColor: 'red',
  },
  {
    id: 15,
    requesterName: 'JAMES B. REYES',
    requesterCode: '16-78901',
    department: 'ADMIN',
    members: [
      'JAMES B. REYES',
      'TRICIA M. LUNA',
      'OLIVER P. DIAZ',
      'HANNAH K. SY'
    ],
    dateFrom: '2026-04-10T08:00',
    dateTo: '2026-04-10T17:00',
    place: 'Makati City Hall Administrative Building Annex Room 210 Gil Puyat Avenue Bel-Air Makati City',
    purpose: 'Inter-Agency Coordination Meeting',
    status: 'Approved',
    statusColor: 'green',
    travelTicketUrl: '/sample-local-pdf.pdf',
    vehicle: { makeAndModel: 'Toyota Hiace 2019', plateNumber: 'ABC-1234', type: 'Van', status: 'Active', assignedUnit: 'Admin' },
    driver: { name: 'Juan Dela Cruz', licenseNumber: 'AB1234567', licenseExpiryDate: '2026-12-31', type: 'Full-time', status: 'Active' },
  },
  {
    id: 16,
    requesterName: 'DIANA C. VILLANUEVA',
    requesterCode: '17-89012',
    department: 'ICTMS',
    dateFrom: '2026-04-15T09:00',
    dateTo: '2026-04-15T16:00',
    place: 'Eastwood City Cyberpark IT Hub Building 6 Level 5 Bagumbayan Quezon City Metro Manila',
    purpose: 'Software Vendor Assessment',
    status: 'For Review',
    statusColor: 'yellow',
  },
  {
    id: 17,
    requesterName: 'KEVIN L. TAN',
    requesterCode: '18-90123',
    department: 'ENGINEERING',
    members: [
      'KEVIN L. TAN',
      'ROSE M. DELA ROSA'
    ],
    dateFrom: '2026-04-18T07:00',
    dateTo: '2026-04-19T17:00',
    place: 'Laguna Technopark Industrial Compound Santa Rosa Laguna Province CALABARZON Region IV-A',
    purpose: 'Equipment Calibration Check',
    status: 'Approved',
    statusColor: 'green',
    vehicle: { makeAndModel: 'Ford Ranger 2022', plateNumber: 'PQR-5566', type: 'Pickup', status: 'Active', assignedUnit: 'Engineering' },
    driver: { name: 'Ramon Reyes', licenseNumber: 'GH5556667', licenseExpiryDate: '2027-06-30', type: 'Full-time', status: 'Active' },
  },
  {
    id: 18,
    requesterName: 'CLAIRE P. DELA ROSA',
    requesterCode: '19-01234',
    department: 'HRMDD',
    dateFrom: '2026-04-22T08:00',
    dateTo: '2026-04-22T12:00',
    place: 'Professional Regulations Commission Building P. Paredes Street Sampaloc Manila Near UST Campus',
    purpose: 'Licensure Renewal Processing',
    status: 'For Review',
    statusColor: 'yellow',
  },
  {
    id: 19,
    requesterName: 'HENRY O. DIAZ',
    requesterCode: '20-12345',
    department: 'ADMIN',
    members: [
      'HENRY O. DIAZ',
      'JESSICA A. CRUZ',
      'MARK R. SANTOS'
    ],
    dateFrom: '2026-04-25T08:00',
    dateTo: '2026-04-26T17:00',
    place: 'Clark International Airport Special Economic Zone Terminal Building Mabalacat Pampanga Central Luzon',
    purpose: 'Airport Logistics Coordination',
    status: 'Approved',
    statusColor: 'green',
    travelTicketUrl: '/sample-local-pdf.pdf',
    vehicle: { makeAndModel: 'Mitsubishi L300 2021', plateNumber: 'YZA-2233', type: 'Van', status: 'Active', assignedUnit: 'Admin' },
    driver: { name: 'Maria Santos', licenseNumber: 'CD2223334', licenseExpiryDate: '2026-09-15', type: 'Full-time', status: 'Active' },
  },
]