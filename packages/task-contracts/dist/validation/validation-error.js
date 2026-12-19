export class TaskValidationError extends Error {
    code;
    constructor(message, code = 'INVALID_TASK_INPUT') {
        super(message);
        this.name = 'TaskValidationError';
        this.code = code;
    }
}
//# sourceMappingURL=validation-error.js.map