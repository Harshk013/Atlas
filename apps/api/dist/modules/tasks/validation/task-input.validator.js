import { BadRequestException } from '@nestjs/common';
export function validateTaskInput(type, input) {
    switch (type) {
        case 'CALCULATE_SUM': {
            const numbers = input.numbers;
            if (!Array.isArray(numbers) ||
                numbers.length === 0 ||
                !numbers.every((num) => typeof num === 'number' && Number.isFinite(num))) {
                throw new BadRequestException('Input must contain a non-empty array of valid numbers');
            }
            break;
        }
        default:
            throw new BadRequestException(`Unsupported task type: ${type}`);
    }
}
//# sourceMappingURL=task-input.validator.js.map