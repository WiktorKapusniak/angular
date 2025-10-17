function processData(name: string, age: number, isActive: boolean, scores: number[], status: "Active" | "Inactive"): void {
  console.log(`Name: ${name}, Status: ${status}`);
  if (age >= 18) {
    console.log("Adult");
  } else {
    console.log("Minor");
  }
  const mean: number = scores.reduce((acc, curr) => acc + curr, 0) / scores.length;
  console.log(mean);
}

processData("Wiktor", 20, true, [1, 2, 3, 4, 5, 6], "Active");
