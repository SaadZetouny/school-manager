import { describe, expect, test } from 'vitest';
import { loadTraineeData } from '../src/storage.js';
import { handleTraineeCommand } from '../src/traineeCommands.js';

describe('Trainee commands', () => {
  test('Adds trainee', () => {
    handleTraineeCommand('ADD', ['Tetiana', 'Zap']);
    const trainees = loadTraineeData();
    const result = trainees.find(
      (trainee) => trainee.firstName === 'Tetiana' && trainee.lastName === 'Zap'
    );
    expect(result).toBeDefined();
  });

  test('Adds trainee with wrong data', () => {
    expect(() => {
      handleTraineeCommand('ADD', []);
    }).toThrow();
  });

  test('Loads trainees as an array', () => {
    expect(loadTraineeData()).toEqual(expect.any(Array));
  });

  test('Update trainee with wrong data', () => {
    expect(() => {
      handleTraineeCommand('UPDATE', []);
    }).toThrow();
  });
});
