export type TaskValidationErrorCode = 'INVALID_TASK_INPUT' | 'UNSUPPORTED_TASK_TYPE' | 'Input must be an object' | 'durationMs must be an integer between 1 and 30000';
export declare class TaskValidationError extends Error {
    readonly code: TaskValidationErrorCode;
    constructor(message: string, code?: TaskValidationErrorCode);
}
