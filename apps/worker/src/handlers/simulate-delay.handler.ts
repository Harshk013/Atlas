import { Injectable } from "@nestjs/common";

import {
    TASK_TYPES,
    type SimulateDelayInput,
    type SimulateDelayOutput,
} from '@atlas/task-contracts';

import { TaskHandler } from "./task-handler.interface.js";

@Injectable()
export class SimulateDelayHandler
    implements TaskHandler<typeof TASK_TYPES.SIMULATE_DELAY>{
    readonly type = TASK_TYPES.SIMULATE_DELAY;
    async execute(input: SimulateDelayInput): Promise<SimulateDelayOutput> {
        
        const startTime = performance.now();

        await new Promise<void>((resolve)=>{
            setTimeout(resolve,input.durationMs);
        });
        const elapsedMs = Math.round(
            performance.now() - startTime,
        );

        return { elapsedMs };
    }

}