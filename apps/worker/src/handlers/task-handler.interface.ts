import type {
    TaskType,
    TaskInputMap,
    TaskOutputMap,
} from '@atlas/task-contracts';

export interface TaskHandler<T extends TaskType> {
    readonly type: T;

    execute(
        input: TaskInputMap[T]
    ): Promise<TaskOutputMap[T]>;
}