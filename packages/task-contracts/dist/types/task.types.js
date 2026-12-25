export const TASK_TYPES = {
    CALCULATE_SUM: 'CALCULATE_SUM',
    SIMULATE_DELAY: 'SIMULATE_DELAY',
};
export function isTaskType(type) {
    return Object.values(TASK_TYPES).some((supportedType) => supportedType === type);
}
//# sourceMappingURL=task.types.js.map