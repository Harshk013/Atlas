
import { Injectable } from '@nestjs/common';

import {
    TASK_TYPES,
    type CalculateSumInput,
    type CalculateSumOutput,
} from '@atlas/task-contracts';

import type { TaskHandler } from './task-handler.interface.js';

@Injectable()
export class CalculateSumHandler
    implements TaskHandler<typeof TASK_TYPES.CALCULATE_SUM> {

    readonly type = TASK_TYPES.CALCULATE_SUM;

    async execute(
        input: CalculateSumInput
    ): Promise<CalculateSumOutput> {

        let sum = 0;
        for (const number of input.numbers) {
            sum += number;
        }

        if (!Number.isFinite(sum)) {
            throw new Error(
                'CALCULATE_SUM produced a non-finite result'
            );
        }

        return { sum };
    }
}
