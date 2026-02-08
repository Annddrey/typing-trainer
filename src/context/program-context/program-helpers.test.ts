import { describe, expect, it } from 'vitest';
import {
  buildExerciseById,
  getAllExercises,
  getNextExerciseId,
} from './program-helpers';

const goals = { minMistakes: 0, targetSpeed: 250 };

const program: TypingProgram = {
  id: 1,
  name: 'Test Program',
  sections: [
    {
      id: 10,
      name: 'Section',
      description: 'Section description',
      subsections: [
        {
          id: 20,
          name: 'Subsection',
          description: 'Subsection description',
          exercises: [
            { id: 1, text: 'a', goals },
            { id: 2, text: 'b', goals },
          ],
        },
      ],
    },
  ],
};

const emptyProgram: TypingProgram = {
  id: 2,
  name: 'Empty Program',
  sections: [
    {
      id: 11,
      name: 'Empty Section',
      description: 'Empty section',
      subsections: [],
    },
  ],
};

describe('program-helpers', () => {
  it('flattens exercises across sections and subsections', () => {
    const exercises = getAllExercises(program);
    expect(exercises.map((exercise) => exercise.id)).toEqual([1, 2]);
  });

  it('builds a fast lookup map by exercise id', () => {
    const exercises = getAllExercises(program);
    const map = buildExerciseById(exercises);
    expect(map.get(1)?.text).toBe('a');
    expect(map.get(2)?.text).toBe('b');
    expect(map.get(999)).toBeUndefined();
  });

  it('returns null for next exercise when no exercises exist', () => {
    const exercises = getAllExercises(emptyProgram);
    expect(getNextExerciseId(exercises, null)).toBeNull();
  });

  it('returns the first exercise when current id is null or missing', () => {
    const exercises = getAllExercises(program);
    expect(getNextExerciseId(exercises, null)).toBe(1);
    expect(getNextExerciseId(exercises, 999)).toBe(1);
  });

  it('wraps from the last exercise to the first', () => {
    const exercises = getAllExercises(program);
    expect(getNextExerciseId(exercises, 2)).toBe(1);
  });

  it('moves to the next exercise when available', () => {
    const exercises = getAllExercises(program);
    expect(getNextExerciseId(exercises, 1)).toBe(2);
  });
});
