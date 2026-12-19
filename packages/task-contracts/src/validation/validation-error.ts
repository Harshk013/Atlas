export type TaskValidationErrorCode =
  | 'INVALID_TASK_INPUT'
  | 'UNSUPPORTED_TASK_TYPE';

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
