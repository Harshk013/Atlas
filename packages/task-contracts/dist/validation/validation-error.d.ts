export type TaskValidationErrorCode = 'INVALID_TASK_INPUT' | 'UNSUPPORTED_TASK_TYPE';
export declare class TaskValidationError extends Error {
    readonly code: TaskValidationErrorCode;
    constructor(message: string, code?: TaskValidationErrorCode);
}
