import { getYear, isValid, addDays, isBefore, isAfter, isSameDay as isSameDayfsn } from "date-fns";

export function getCurrentYear(): number {
  return getYear(new Date());
}

export function add(date: Date, amount: number): Date {
  if (!isValid(date)) {
    throw new Error('Invalid date provided');
  }
  if (typeof amount !== "number" || isNaN(amount)) {
    throw new Error('Invalid amount provided');
  }

  //Note: Tests define the contract as days only so we use addDays
  return addDays(date, amount);
}

export function isWithinRange(date: Date, from: Date, to: Date): boolean {
  if (!isValid(date) || !isValid(from) || !isValid(to)){
    throw new Error('Invalid date provided');
  }

  if (isAfter(from, to)) {
    throw new Error('Invalid range: from date must be before to date');
  }

  return isAfter(date, from) && isBefore(date, to);
}

export function isDateBefore(date: Date, compareDate: Date): boolean {
  if(!isValid(date) || !isValid(compareDate)){
    throw new Error('Invalid date provided');
  }

  return isBefore(date, compareDate);
}

export function isSameDay(date: Date, compareDate: Date): boolean {
  if(!isValid(date) || !isValid(compareDate)){
    throw new Error('Invalid date provided');
  }

  return isSameDayfsn(date, compareDate);
}

// Simulates fetching holidays from an API
export async function getHolidays(year: number): Promise<Date[]> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        new Date(year, 0, 1),   // New Year's Day
        new Date(year, 11, 25), // Christmas
        new Date(year, 11, 31), // New Year's Eve
      ]);
    }, 100);
  });
}

export async function isHoliday(date: Date): Promise<boolean> {
  if(!isValid(date)){
    throw new Error('Invalid date provided');
  }

  const holidays = await getHolidays(date.getFullYear());
  return holidays.some(holiday => isSameDay(date, holiday));
}
