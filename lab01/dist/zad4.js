"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function processQueue(tasks, maxConcurrent) { }
const tasks = [
    async () => {
        await new Promise((res) => setTimeout(res, 1000));
        return "Task 1 done after 1s";
    },
    async () => {
        await new Promise((res) => setTimeout(res, 500));
        return "Task 2 done after 0.5s";
    },
    async () => {
        await new Promise((res) => setTimeout(res, 1500));
        return "Task 3 done after 1.5s";
    },
    async () => {
        await new Promise((res) => setTimeout(res, 700));
        return "Task 4 done after 0.7s";
    },
];
//# sourceMappingURL=zad4.js.map