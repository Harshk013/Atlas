var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Injectable } from '@nestjs/common';
import { TASK_TYPES, } from '@atlas/task-contracts';
let CalculateSumHandler = class CalculateSumHandler {
    type = TASK_TYPES.CALCULATE_SUM;
    async execute(input) {
        let sum = 0;
        for (const number of input.numbers) {
            sum += number;
        }
        if (!Number.isFinite(sum)) {
            throw new Error('CALCULATE_SUM produced a non-finite result');
        }
        return { sum };
    }
};
CalculateSumHandler = __decorate([
    Injectable()
], CalculateSumHandler);
export { CalculateSumHandler };
//# sourceMappingURL=calculate-sum.handler.js.map