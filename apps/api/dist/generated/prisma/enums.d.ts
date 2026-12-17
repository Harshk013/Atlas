export declare const TaskStatus: {
    readonly PENDING: "PENDING";
    readonly RUNNING: "RUNNING";
    readonly COMPLETED: "COMPLETED";
    readonly FAILED: "FAILED";
};
export type TaskStatus = (typeof TaskStatus)[keyof typeof TaskStatus];
