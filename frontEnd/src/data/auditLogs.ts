export type AuditLog = {
  id: number
  userName: string
  userEmail: string
  action: string
  dateTime: string // ISO
  subject: string
  browser: string
}

export const auditLogs: AuditLog[] = [
  { id: 1, userName: "Divyansh Pandey", userEmail: "pandeydivy07@gmail.com", action: "Changing", dateTime: "2023-12-21T12:17:48", subject: "Changing dates", browser: "Chrome" },
  { id: 2, userName: "Divyansh Pandey", userEmail: "pandeydivy07@gmail.com", action: "Updates", dateTime: "2023-12-21T12:17:48", subject: "Making updates", browser: "Safari" },
  { id: 3, userName: "Shivani Singh", userEmail: "ssingh69@gmail.com", action: "Deleting", dateTime: "2023-12-21T12:17:48", subject: "Deleting information", browser: "Chrome" },
  { id: 4, userName: "Charlie Jhonson", userEmail: "charlie56@gmail.com", action: "Uploading", dateTime: "2023-12-21T12:17:48", subject: "Uploading docs", browser: "Mozilla" },
  { id: 5, userName: "Shivani Singh", userEmail: "ssingh69@gmail.com", action: "Feedback", dateTime: "2023-12-21T12:17:48", subject: "Giving feedback", browser: "Safari" },
  { id: 6, userName: "Divyansh Pandey", userEmail: "pandeydivy07@gmail.com", action: "Comment", dateTime: "2023-12-21T12:17:48", subject: "Comment", browser: "Chrome" },
  { id: 7, userName: "Charlie Jhonson", userEmail: "charlie56@gmail.com", action: "Comment", dateTime: "2023-12-21T12:17:48", subject: "Comment", browser: "Mozilla" },
  { id: 8, userName: "Olivia Turner", userEmail: "olivia@unittledui.com", action: "Changing", dateTime: "2023-12-21T12:17:48", subject: "Changing dates", browser: "Chrome" },
]
