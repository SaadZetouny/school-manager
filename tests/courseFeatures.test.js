import { describe, expect, test } from 'vitest';
import { handleCourseCommand } from '../src/courseCommands.js';
import { exportHTML } from '../src/exportHTML.js';
import { loadCourseData } from '../src/storage.js';

describe('school manager', () => {
  test('rejects an invalid course date', () => {
    expect(() =>
      handleCourseCommand('ADD', ['Web Development', '2027-02-29'])
    ).toThrow('Invalid start date');
  });

  test('rejects an unknown course command', () => {
    expect(() => handleCourseCommand('UNKNOWN', [])).toThrow(
      'Unknown course subcommand'
    );
  });

  test('loads courses as an array', () => {
    expect(loadCourseData()).toEqual(expect.any(Array));
  });

  test('rejects an unknown export format', () => {
    expect(() => exportHTML('PDF', [])).toThrow('Uknown EXPORT sub-command');
  });
});
