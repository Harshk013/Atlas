var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Injectable } from '@nestjs/common';
import { CalculateSumHandler } from './calculate-sum.handler.js';
import { SimulateDelayHandler } from './simulate-delay.handler.js';
let TaskHandlerRegistry = class TaskHandlerRegistry {
    handlers = new Map();
    constructor(calculateSumHandler, simulatDelayHandler) {
        this.register(calculateSumHandler);
        this.register(simulatDelayHandler);
    }
    register(handler) {
        if (this.handlers.has(handler.type)) {
            throw new Error(`Handler already registered for ${handler.type}`);
        }
        this.handlers.set(handler.type, handler);
    }
    get(type) {
        return this.handlers.get(type);
    }
};
TaskHandlerRegistry = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [CalculateSumHandler,
        SimulateDelayHandler])
], TaskHandlerRegistry);
export { TaskHandlerRegistry };
//# sourceMappingURL=handler.registry.js.map