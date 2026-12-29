export function formatDate(date) {
  return new Intl.DateTimeFormat("pt-AO", {
    timeZone: "Africa/Luanda",
    dateStyle: "long",
    timeStyle: "short",
  }).format(new Date(date))
}