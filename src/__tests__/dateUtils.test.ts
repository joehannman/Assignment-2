import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { getCurrentYear, add, isWithinRange, isDateBefore, isSameDay, getHolidays, isHoliday } from '../dateUtils';

describe("getCurrentYear", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("returns the year from the current moment", () => {
    vi.setSystemTime(new Date('2022-05-15'));

    expect(getCurrentYear()).toBe(2022);
  });
});

describe("add", () => {
  it("should add days to a valid date", () => {
    expect(add(new Date(2022, 5, 15), 3)).toEqual(new Date(2022, 5, 18));
  });

  it("should throw if amount is not a number", () => {
    expect(() => add(new Date(2022, 5, 15), '3')).toThrow('Invalid amount provided');
  });

  it("should throw if date is not a Date object", () => {
    expect(() => add('2022-5-15' as any, 3)).toThrow('Invalid date provided');
  })
});

describe("isWithinRange", () => {
  const date = new Date(2022, 4, 15);
  const from = new Date(2022, 4, 10); 
  const to   = new Date(2022, 4, 20);

  it("should not accept invalid date types", () => {
    expect(() => isWithinRange("2022-05-15", "2022-05-10", "2022-05-20"))
      .toThrow("Invalid date provided");
    expect(() => isWithinRange("bla", "bla", "bla"))
      .toThrow("Invalid date provided");
    expect(() => isWithinRange(new Date("bla"), new Date(), new Date()))
      .toThrow("Invalid date provided");

  });

  it("should return true when date is within range", () => {
    expect(isWithinRange(date, from, to)).toBe(true);
  });

  it("should return false when date is not within range", () => {
    expect(isWithinRange(from, date, to)).toBe(false);
  });

  it("should treat boundaries as exclusive", () => {
    expect(isWithinRange(from, from, to)).toBe(false);
    expect(isWithinRange(to, from, to)).toBe(false);
  });


  it("should throw if from date is after to date", () => {
    expect(() => isWithinRange(date, to, from))
      .toThrow("Invalid range: from date must be before to date");
  });

});

describe("isDateBefore", () => {
  const date = new Date(2022, 4, 15);
  const compareDate = new Date(2022, 4, 20);
  it("should return true if date is before compare date", () => {
    expect(isDateBefore(date, compareDate)).toBe(true);
  });

  it("should return false if date is not before compareDate", () => {
    expect(isDateBefore(compareDate, date)).toBe(false);
    expect(isDateBefore(date, date)).toBe(false);
  });

  it("should not accept invalid date types", () => {
    expect(() => isDateBefore("2022-05-15", "2022-05-20"))
      .toThrow("Invalid date provided");
    expect(() => isDateBefore("bla", "bla"))
      .toThrow("Invalid date provided");
    expect(() => isDateBefore(new Date("bla"), new Date()))
      .toThrow("Invalid date provided");
  });
});

describe("isSameDay", () => {
  const date = new Date(2022, 4, 15);
  const compareDate = new Date(2022, 4, 20);

  it("should return true if the two dates are the same", () => {
    expect(isSameDay(date, date)).toBe(true);
    expect(isSameDay(compareDate, compareDate)).toBe(true);
  });

  it("should return false if the two dates aren't the same", () => {
    expect(isSameDay(date, compareDate)).toBe(false);
  });

  it("should return true for same calendar day even if time differs", () => {
    const morning = new Date(2022, 4, 15, 8, 0, 0);
    const evening = new Date(2022, 4, 15, 22, 30, 0);

    expect(isSameDay(morning, evening)).toBe(true);
  });

  it("should not accept invalid date types", () => {
    expect(() => isSameDay("2022-05-15", "2022-05-20"))
      .toThrow("Invalid date provided");
    expect(() => isSameDay("bla", "bla"))
      .toThrow("Invalid date provided");
    expect(() => isSameDay(new Date("bla"), new Date()))
      .toThrow("Invalid date provided");
  });
});

describe("getHolidays", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("resolves to an array of 3 Date objects", async () => {
    const promise = getHolidays(2025);

    vi.runAllTimers();

    const holidays = await promise;

    expect(Array.isArray(holidays)).toBe(true);
    expect(holidays).toHaveLength(3);
    holidays.forEach(d => expect(d).toBeInstanceOf(Date));

  });

  it("should return the correct holiday dates for a year", async () => {
    const promise = getHolidays(2025);

    vi.runAllTimers();

    const holidays = await promise;

    expect(holidays).toEqual([
      new Date(2025, 0, 1),
      new Date(2025, 11, 25),
      new Date(2025, 11, 31),
    ]);
  });

});

describe("isHoliday", () => {
  it("should return true if the given date is a holiday", async () => {
    await expect(isHoliday(new Date(2025, 11, 25))).resolves.toBe(true);
    await expect(isHoliday(new Date(2025, 0, 1))).resolves.toBe(true);
    await expect(isHoliday(new Date(2025, 11, 31))).resolves.toBe(true);
  });

  it("should return false if given date is not a holiday", async () => {
    await expect(isHoliday(new Date(2025, 11, 5))).resolves.toBe(false);
  });

  it("should throw if an invalid date is provided", async () => {
    await expect(isHoliday("bla" as any)).rejects.toThrow("Invalid date provided");
    await expect(isHoliday("2025-05-15" as any)).rejects.toThrow("Invalid date provided");
    await expect(isHoliday(new Date("bla"))).rejects.toThrow("Invalid date provided");
  });
});
