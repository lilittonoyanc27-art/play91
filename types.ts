/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export enum GameMode {
  LEARN = 'learn',
  COMPETE = 'compete',
  MAZE_3D = 'maze_3d'
}

export enum ExerciseType {
  MULTIPLE_CHOICE = 'multiple_choice',
  SENTENCE_BUILDER = 'sentence_builder'
}

export interface Exercise {
  id: string;
  type: ExerciseType;
  question: string;
  options: string[];
  answer: string;
  translation?: string;
}

export interface Lesson {
  id: string;
  title: string;
  description: string;
  exercises: Exercise[];
  progress: number;
}
