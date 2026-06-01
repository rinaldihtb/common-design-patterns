import { Employee } from "./Employee.ts";

export class EmployeeFactory {
    static createManager(name: string): Employee {
        return new Employee(name, "Manager", 10000000);
    }

    static createStaff(name: string): Employee {
        return new Employee(name, "Staff", 5000000);
    }

    static createEmployee(name: string, type: "manager" | "staff"): Employee {
        if (type === "manager") {
            return new Employee(name, "Manager", 10000000);
        }
        return new Employee(name, "Staff", 5000000);
    }
}