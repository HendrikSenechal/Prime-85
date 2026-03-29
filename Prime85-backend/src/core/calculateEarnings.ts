export const hoursWorkedShoot = (start: Date, end: Date): number => {
  const diffMs = Math.max(0, end.getTime() - start.getTime()); // guard against negative
  return diffMs / (1000 * 60 * 60); // convert ms → hours
};

export const calculateEarningShoot = (start: Date, end: Date, rate: number): number => {
  const hours = hoursWorkedShoot(start, end);
  return hours * rate;
};
