import { type TaskInputMap, type TaskType } from '../types/task.types.js';
export declare function parseTaskInput<T extends TaskType>(type: T, input: unknown): TaskInputMap[T];
export declare function parseTaskInput(type: string, input: unknown): unknown;
