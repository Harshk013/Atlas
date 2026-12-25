export type TaskValidationErrorCode =
  | 'INVALID_TASK_INPUT'
  | 'UNSUPPORTED_TASK_TYPE'
  | 'Input must be an object'
  | 'durationMs must be an integer between 1 and 30000';
  

export class TaskValidationError extends Error {
  public readonly code: TaskValidationErrorCode;

  constructor(
    message: string,
    code: TaskValidationErrorCode = 'INVALID_TASK_INPUT',
  ) {
    super(message);
    this.name = 'TaskValidationError';
    this.code = code;
  }
}
