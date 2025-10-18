export const calculateFine = (dueDate, returnDate = null) => {
  const finePerDay = 2; // dollars per day

  if (!dueDate) return 0;

  const due = new Date(dueDate);
  if (Number.isNaN(due.getTime())) return 0;

  // Use return date if provided, otherwise use current date
  const checkDate = returnDate ? new Date(returnDate) : new Date();
  
  if (checkDate <= due) return 0;

  const msPerDay = 24 * 60 * 60 * 1000;
  const diffMs = checkDate.getTime() - due.getTime();
  const lateDays = Math.ceil(diffMs / msPerDay);

  return lateDays * finePerDay;
};
