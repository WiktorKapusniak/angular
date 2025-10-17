class Employee {
  private name: string;
  private salary: number;

  constructor(name: string, salary: number) {
    this.name = name;
    this.salary = salary;
  }

  getDetails(): object {
    return {
      name: this.name,
      salary: this.salary,
    };
  }
}
class Manager extends Employee {
  public departament: string;

  constructor(name: string, salary: number, departament: string) {
    super(name, salary);
    this.departament = departament;
  }

  getDetails(): object {
    const basedetails = super.getDetails();
    return {
      ...basedetails,
      departament: this.departament,
    };
  }
}

class Developer extends Employee {
  public programmingLanguages: string[];

  constructor(name: string, salary: number, programmingLanguages: string[]) {
    super(name, salary);
    this.programmingLanguages = programmingLanguages;
  }

  getDetails(): object {
    const basicDetails = super.getDetails();
    return {
      ...basicDetails,
      programmingLanguages: this.programmingLanguages,
    };
  }
}

function printEmployeeDetails(employee: Employee): void {
  const info = employee.getDetails();
  console.log(info);
}
const emp1 = new Employee("Alice", 50000);
const mgr1 = new Manager("Bob", 80000, "Sales");
const dev1 = new Developer("Charlie", 70000, ["JavaScript", "TypeScript"]);

printEmployeeDetails(emp1);
printEmployeeDetails(mgr1);
printEmployeeDetails(dev1);
