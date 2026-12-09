export function formatDate(date: string): string{
  const selectedDate = new Date(date)
  return selectedDate.toLocaleString("default", {
    day: "numeric",
    month: "long",
    year: "numeric"
  })
}