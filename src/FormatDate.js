export const formatDate = (dateStr, withYear = true) => {
  if (!dateStr) return "";
  const opts = { month: "short", day: "numeric" };
  if (withYear) opts.year = "numeric";
  return `${new Intl.DateTimeFormat("en-US", opts).format(new Date(dateStr))}`
};

export const formatPeriod = (start, end) => {
  if (start && end) {
    const s = new Date(start);
    const e = new Date(end);

    // Same exact day
    if (s.toDateString() === e.toDateString()) {
      return formatDate(start);
    }

    if (s.getFullYear() === e.getFullYear()) {
      if (s.getMonth() === e.getMonth()) {

        return `${new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric" }).format(s)} - ${new Intl.DateTimeFormat("en-US", { day: "numeric" }).format(e)}, ${s.getFullYear()}`;
      }
      return `${new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric" }).format(s)} - ${new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric" }).format(e)}, ${s.getFullYear()}`;
    }

    return `${formatDate(start)} - ${formatDate(end)}`;
  }

  if (start) return `From ${formatDate(start)}`;
  if (end) return `Until ${formatDate(end)}`;
  if (!start && !end) return "Not specified"
  return "";
};
