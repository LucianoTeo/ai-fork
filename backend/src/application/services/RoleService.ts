import { Role, CreateRoleRequest, UpdateRoleRequest } from '../../domain/entities/Role';
import { IRoleRepository } from '../../domain/repositories/IRoleRepository';

export class RoleService {
  constructor(private readonly roleRepository: IRoleRepository) {}

  async getAllRoles(): Promise<Role[]> {
    return await this.roleRepository.findAll();
  }

  async getRoleById(id: string): Promise<Role | null> {
    if (!id) {
      throw new Error('Role ID is required');
    }
    return await this.roleRepository.findById(id);
  }

  async getRoleByName(name: string): Promise<Role | null> {
    if (!name) {
      throw new Error('Role name is required');
    }
    return await this.roleRepository.findByName(name);
  }

  async createRole(roleData: CreateRoleRequest): Promise<Role> {
    if (!roleData.name || !roleData.description) {
      throw new Error('Name and description are required');
    }

    // Check if role already exists
    const existingRole = await this.roleRepository.findByName(roleData.name);
    if (existingRole) {
      throw new Error('Role with this name already exists');
    }

    return await this.roleRepository.create(roleData);
  }

  async updateRole(id: string, roleData: UpdateRoleRequest): Promise<Role | null> {
    if (!id) {
      throw new Error('Role ID is required');
    }

    // Check if role exists
    const existingRole = await this.roleRepository.findById(id);
    if (!existingRole) {
      throw new Error('Role not found');
    }

    // If name is being updated, check if it's already taken
    if (roleData.name && roleData.name !== existingRole.name) {
      const roleWithName = await this.roleRepository.findByName(roleData.name);
      if (roleWithName) {
        throw new Error('Role name is already taken');
      }
    }

    return await this.roleRepository.update(id, roleData);
  }

  async deleteRole(id: string): Promise<boolean> {
    if (!id) {
      throw new Error('Role ID is required');
    }

    const existingRole = await this.roleRepository.findById(id);
    if (!existingRole) {
      throw new Error('Role not found');
    }

    return await this.roleRepository.delete(id);
  }
} 