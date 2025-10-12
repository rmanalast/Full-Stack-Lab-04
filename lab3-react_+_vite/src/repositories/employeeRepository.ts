import type { DepartmentData } from "../types/Employee";

// In-memory storage for employee data
let employeeData: DepartmentData[] = [];

// The CRUD operations for Employee data

// Get all employee data
export async function getEmployeeData(): Promise<DepartmentData[]> {
    if (employeeData.length === 0) {
        const res = await fetch("../public/employees.json");
        if (!res.ok) {
            throw new Error("Failed to fetch employee data");
        }
        employeeData = await res.json();
    }
    return employeeData;
}

// Add a new employee to a department
export async function addEmployee(department: string, employee: string) {
    const dept = employeeData.find(d => d.department === department);
    if (!dept) {
        throw new Error(`Department ${department} not found`);
    }
    dept.employees.push(employee);
    return dept;
}

// Get employees by department
export async function getEmployeesByDepartment(department: string): Promise<DepartmentData | undefined> {
    return employeeData.find(d => d.department === department);
}

// Remove an employee from a department
export async function removeEmployee(department: string, employee: string) {
    const dept = employeeData.find(d => d.department === department);
    if (!dept) return;

    dept.employees = dept.employees.filter(e => e !== employee);
    return dept;
}