import { EmployeeFactory } from "./EmployeeFactory.ts";

const employees = [
    EmployeeFactory.createManager("Hatori"),
    EmployeeFactory.createManager("Van"),
    EmployeeFactory.createStaff("Vin"),
    EmployeeFactory.createStaff("Vun"),
    EmployeeFactory.createEmployee("Van", "manager")
]

console.info(employees)
