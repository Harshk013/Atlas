import { isTaskType, TASK_TYPES, } from '../types/task.types.js';
import { parseCalculateSumInput } from './calculate-sum.validator.js';
import { parseSimulateDelayInput } from './simluate-delay.validator.js';
import { TaskValidationError } from './validation-error.js';
const taskInputValidators = {
    [TASK_TYPES.CALCULATE_SUM]: parseCalculateSumInput,
    [TASK_TYPES.SIMULATE_DELAY]: parseSimulateDelayInput,
};
export function parseTaskInput(type, input) {
    if (!isTaskType(type)) {
        throw new TaskValidationError(`Unsupported task type: ${type}`, 'UNSUPPORTED_TASK_TYPE');
    }
    return taskInputValidators[type](input);
}
//# sourceMappingURL=task-input.validator.js.map