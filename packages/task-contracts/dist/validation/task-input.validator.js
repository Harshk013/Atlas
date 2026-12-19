import { TASK_TYPES } from '../types/task.types.js';
import { parseCalculateSumInput } from './calculate-sum.validator.js';
import { TaskValidationError } from './validation-error.js';
const taskInputValidators = {
    [TASK_TYPES.CALCULATE_SUM]: parseCalculateSumInput,
};
export function parseTaskInput(type, input) {
    const validator = taskInputValidators[type];
    if (!validator) {
        throw new TaskValidationError(`Unsupported task type: ${type}`, 'UNSUPPORTED_TASK_TYPE');
    }
    return validator(input);
}
//# sourceMappingURL=task-input.validator.js.map