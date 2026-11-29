import getMonthDates from '../utils/getMonthDates.ts';
import { describe, expect, it } from 'vitest';

describe('getMonthDates', () => {
  it('return correct array with null fillers', () => {
    const year = 2026;
    const month = 11;
    const dates = getMonthDates(year, month);

    const expectedArray = [
      null,
      null,
      null,
      null,
      null,
      null,
      1,
      2,
      3,
      4,
      5,
      6,
      7,
      8,
      9,
      10,
      11,
      12,
      13,
      14,
      15,
      16,
      17,
      18,
      19,
      20,
      21,
      22,
      23,
      24,
      25,
      26,
      27,
      28,
      29,
      30,
    ];
    expect(dates.map((date) => (date instanceof Date ? date.getDate() : date))).toEqual(
      expectedArray
    );
  });
  it('return correct array with fillers', () => {
    const year = 2026;
    const month = 11;
    const dates = getMonthDates(year, month, true);
    const expectedArray = [
      '26',
      '27',
      '28',
      '29',
      '30',
      '31',
      1,
      2,
      3,
      4,
      5,
      6,
      7,
      8,
      9,
      10,
      11,
      12,
      13,
      14,
      15,
      16,
      17,
      18,
      19,
      20,
      21,
      22,
      23,
      24,
      25,
      26,
      27,
      28,
      29,
      30,
      '1',
      '2',
      '3',
      '4',
      '5',
      '6',
    ];
    expect(dates.map((date) => (date instanceof Date ? date.getDate() : date))).toEqual(
      expectedArray
    );
  });
  it('should correct fill array if month ends at Sunday', () => {
    const year = 2027;
    const month = 1;
    const dates = getMonthDates(year, month, true);
    const expectedArray = [
      '28',
      '29',
      '30',
      '31',
      1,
      2,
      3,
      4,
      5,
      6,
      7,
      8,
      9,
      10,
      11,
      12,
      13,
      14,
      15,
      16,
      17,
      18,
      19,
      20,
      21,
      22,
      23,
      24,
      25,
      26,
      27,
      28,
      29,
      30,
      31,
    ];
    expect(dates.map((date) => (date instanceof Date ? date.getDate() : date))).toEqual(
      expectedArray
    );
  });
  it('should correct fill array if month starts at Monday', () => {
    const year = 2026;
    const month = 6;
    const dates = getMonthDates(year, month, true);
    const expectedArray = [
      1,
      2,
      3,
      4,
      5,
      6,
      7,
      8,
      9,
      10,
      11,
      12,
      13,
      14,
      15,
      16,
      17,
      18,
      19,
      20,
      21,
      22,
      23,
      24,
      25,
      26,
      27,
      28,
      29,
      30,
      '1',
      '2',
      '3',
      '4',
      '5',
    ];
    expect(dates.map((date) => (date instanceof Date ? date.getDate() : date))).toEqual(
      expectedArray
    );
  });
  it('should correct generate month for leap year', () => {
    const year = 2024;
    const month = 2;
    const dates = getMonthDates(year, month, true);
    const expectedArray = [
      '29',
      '30',
      '31',
      1,
      2,
      3,
      4,
      5,
      6,
      7,
      8,
      9,
      10,
      11,
      12,
      13,
      14,
      15,
      16,
      17,
      18,
      19,
      20,
      21,
      22,
      23,
      24,
      25,
      26,
      27,
      28,
      29,
      '1',
      '2',
      '3',
    ];
    expect(dates.map((date) => (date instanceof Date ? date.getDate() : date))).toEqual(
      expectedArray
    );
  });
});
