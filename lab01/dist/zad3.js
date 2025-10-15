"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function transformFunc(order) {
    return {
        id: order.id,
        amount: order.amount * 2,
    };
}
function transformData(transformFunc, orders) {
    const filtered = orders.filter((x) => x.status === "completed");
    const filteredCompleted = filtered.map((x) => transformFunc(x));
    return filteredCompleted.reduce((acc, curr) => {
        return (acc += curr.amount);
    }, 0);
}
const orders = [
    { id: 7, amount: 1, status: "completed" },
    { id: 3, amount: 2, status: "pending" },
    { id: 5, amount: 3, status: "completed" },
    { id: 2, amount: 5, status: "pending" },
    { id: 1, amount: 2, status: "canceled" },
];
console.log(transformData(transformFunc, orders));
//# sourceMappingURL=zad3.js.map