import * as EmployeeRepo from "../repositories/employeeRepository";
import * as OrganizationRepo from "../repositories/organizationRepository";
import type { DepartmentData } from "../types/Employee";
import type { OrganizationData } from "../types/Organization";

// Function to validate and add a new employee
export async function addEmployee(
  department: string,
  employee: string
): Promise<{ success: boolean; error?: string }> {
  if (!employee || employee.trim().length < 3) {
    return { success: false, error: "Employee name must have at least 3 characters." };
  }

  const departments: DepartmentData[] = await EmployeeRepo.getEmployeeData();
  const departmentExists = departments.some(
    (d) => d.department.toLowerCase() === department.toLowerCase()
  );

  if (!departmentExists) {
    return { success: false, error: "Selected department does not exist." };
  }

  await EmployeeRepo.addEmployee(department, employee);
  return { success: true };
}

// Function to validate and add a new role
export async function addRole(
  role: string,
  name: string
): Promise<{ success: boolean; error?: string }> {
  if (!role || role.trim().length < 3) {
    return { success: false, error: "Role must have at least 3 characters." };
  }

  if (!name || name.trim().length < 3) {
    return { success: false, error: "Name must have at least 3 characters." };
  }

  const roles: OrganizationData[] = await OrganizationRepo.getOrganizationData();
  const roleAlreadyFilled = roles.some(
    (r) => r.role.toLowerCase() === role.toLowerCase()
  );

  if (roleAlreadyFilled) {
    return { success: false, error: "This role is already filled." };
  }

  await OrganizationRepo.addRole(role, name);
  return { success: true };
}