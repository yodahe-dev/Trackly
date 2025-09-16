// Calculate hours between two ISO dates
export const calculateHours = (startISO: string, endISO: string) => {
  const start = new Date(startISO).getTime();
  const end = new Date(endISO).getTime();
  return (end - start) / 1000 / 3600; // hours
};

// Start timer
export const startTimer = (): string => {
  return new Date().toISOString();
};

// Stop timer and return duration in hours
export const stopTimer = (startTime?: string): { endTime: string; duration: number } => {
  if (!startTime) throw new Error("Start time required");
  const endTime = new Date().toISOString();
  const duration = calculateHours(startTime, endTime);
  return { endTime, duration };
};
