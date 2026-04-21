export function calcAge(birthdate: string): string {
  const birth = new Date(birthdate)
  const now = new Date()
  let y = now.getFullYear() - birth.getFullYear()
  let m = now.getMonth() - birth.getMonth()
  if (m < 0) { y--; m += 12 }
  return y > 0 ? `${y}y ${m}m` : `${m}mo`
}

export function fmtDate(d: string): string {
  return new Date(d).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

// Returns YYYY-MM-DD from a Date object
export function toApiDate(date: Date): string {
  return date.toISOString().split('T')[0]!
}
