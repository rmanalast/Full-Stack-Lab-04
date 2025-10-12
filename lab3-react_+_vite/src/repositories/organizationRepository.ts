import type { OrganizationData } from "../types/Organization";

// In-memory storage for organization data
let organizationData: OrganizationData[] = [];

// The CRUD operations for Organization data

// Get all organization data
export async function getOrganizationData(): Promise<OrganizationData[]> {
    if (organizationData.length === 0) {
        const res = await fetch("../public/organizations.json");
        if (!res.ok) {
            throw new Error("Failed to fetch organization data");
        }
        organizationData = await res.json();
    }
    return organizationData;
}

// Add a new role to an organization
export async function addRole(role: string, name: string) {
    // Check if the role already exists
    const exists = organizationData.find(r => r.role === role);
    if (exists) {
        throw new Error(`Role ${role} already exists`);
    }

    // Create a new role
    const newRole: OrganizationData = { role, name };
    organizationData.push(newRole);
    return newRole;
}

// Get role by name
export async function getRoleByName(name: string): Promise<OrganizationData | undefined> {
    return organizationData.find(r => r.name === name);
}

// Remove a role from the organization
export async function removeRole(role: string) {
    organizationData = organizationData.filter(r => r.role !== role);
    return organizationData;
}
