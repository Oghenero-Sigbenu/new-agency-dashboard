import { months } from "./constants";
export function checkDateRange(start: string, end: string): boolean {
  const startDate = new Date(start);
  const endDate = new Date(end);

  return startDate < endDate;
}

export const isValidLink = (url: string) => {
  // Regular expression to validate URLs
  const pattern = new RegExp(
    "^(https?:\\/\\/)?" + // Optional protocol (http or https)
    "((([a-zA-Z\\d]([a-zA-Z\\d-]*[a-zA-Z\\d])*)\\.)+[a-zA-Z]{2,}|" + // Domain name
    "((\\d{1,3}\\.){3}\\d{1,3}))" + // OR IPv4 address
    "(\\:\\d+)?(\\/[-a-zA-Z\\d%_.~+]*)*" + // Optional port and path
    "(\\?[;&a-zA-Z\\d%_.~+=-]*)?" + // Optional query string
    "(\\#[-a-zA-Z\\d_]*)?$", // Optional fragment
    "i"
  );
  return !!pattern.test(url);
};

export function generateTransactions(count = 60, type: string) {
  return Array.from({ length: count }, (_, i) => {
    const randomAmount = (Math.floor(Math.random() * 950000) + 50000).toLocaleString(); // Random amount between 50,000 and 1,000,000
    const randomDate = new Date(2025, Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1)
      .toISOString()
      .split("T")[0]; // Random date in 2025

    const statuses = ["Paid", "Canceled", "Pending"]

    return {
      name: `Transaction ${i + 1}`,
      amount: `N ${randomAmount}.00`,
      description: `Description for transaction ${i + 1}`,
      date: randomDate,
      status: statuses[Math.floor(Math.random() * statuses.length)],
      type: type,
    };
  });
}

export function formatTimestamp(isoString: string | number | Date) {
  const dateObj = new Date(isoString);

  const date = dateObj.toISOString().split('T')[0]; // Extract date in yyyy-mm-dd format
  const time = dateObj.toISOString().split('T')[1].slice(0, 5); // Extract time in HH:MM format

  return { date, time };
}


export function getPreviousDay(range: any, date: any = new Date()): any {
  const previous = date
  previous.setDate(date.getDate() - range)
  return previous;
}

export function getFormattedDate(date: any, week: any) {
  let year = date.getFullYear()
  let month = date.getMonth()
  let day = date.getDate()
  // debugger

  if (week) {
    return (`${months[month]} ${day}`)
  }
  return (`${months[month]} ${day}, ${year}`)
}
