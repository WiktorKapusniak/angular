type task = () => Promise<string>;

function processQueue(tasks: task[], maxConcurrent: any) {}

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
