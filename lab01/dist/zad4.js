"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
async function processQueue(tasks, maxConcurrent) {
    const results = [];
    const running = [];
    for (const task of tasks) {
        const promise = task().then((result) => {
            results.push(result);
        });
        running.push(promise);
        if (running.length >= maxConcurrent) {
            await Promise.race(running);
            for (let i = running.length - 1; i >= 0; i--) {
                if (await Promise.resolve(running[i]).then(() => true, () => true)) {
                    running.splice(i, 1);
                }
            }
        }
    }
    await Promise.all(running);
    return results;
}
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
processQueue(tasks, 2).then((results) => {
    console.log("Wyniki w kolejności zakończenia:");
    console.log(results);
});
//# sourceMappingURL=zad4.js.map