interface Order {
  id: number;
  amount: number;
  status: string;
}
interface OrderTransformed {
  id: number;
  amount: number;
}

function transformFunc(order: Order): OrderTransformed {
  return {
    id: order.id,
    amount: order.amount * 2,
  };
}

function transformData(transformFunc: (order: Order) => OrderTransformed, orders: Order[]) {
  const filtered: Order[] = orders.filter((x) => x.status === "completed");
  const filteredCompleted = filtered.map((x) => transformFunc(x));
  return filteredCompleted.reduce((acc: number, curr: OrderTransformed) => {
    return (acc += curr.amount);
  }, 0);
}

const orders: Order[] = [
  { id: 7, amount: 1, status: "completed" },
  { id: 3, amount: 2, status: "pending" },
  { id: 5, amount: 3, status: "completed" },
  { id: 2, amount: 5, status: "pending" },
  { id: 1, amount: 2, status: "canceled" },
];

console.log(transformData(transformFunc, orders));
