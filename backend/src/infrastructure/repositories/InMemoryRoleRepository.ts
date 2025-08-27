import { Role, CreateRoleRequest, UpdateRoleRequest } from '../../domain/entities/Role';
import { IRoleRepository } from '../../domain/repositories/IRoleRepository';
import { UUIDUtils } from '../utils/uuidUtils';

export class InMemoryRoleRepository implements IRoleRepository {
  private roles: Role[] = [];

  async findAll(): Promise<Role[]> {
    return [...this.roles];
  }

  async findById(id: string): Promise<Role | null> {
    const role = this.roles.find(r => r.id === id);
    return role ? { ...role } : null;
  }

  async findByName(name: string): Promise<Role | null> {
    const role = this.roles.find(r => r.name === name);
    return role ? { ...role } : null;
  }

  async create(roleData: CreateRoleRequest): Promise<Role> {
    const newRole: Role = {
      id: UUIDUtils.generateId(),
      ...roleData,
      createdAt: new Date(),
      updatedAt: new Date()
    };

    this.roles.push(newRole);
    return { ...newRole };
  }

  async update(id: string, roleData: UpdateRoleRequest): Promise<Role | null> {
    const roleIndex = this.roles.findIndex(r => r.id === id);
    if (roleIndex === -1) {
      return null;
    }

    const updatedRole: Role = {
      ...this.roles[roleIndex],
      ...roleData,
      updatedAt: new Date()
    };

    this.roles[roleIndex] = updatedRole;
    return { ...updatedRole };
  }

  async delete(id: string): Promise<boolean> {
    const roleIndex = this.roles.findIndex(r => r.id === id);
    if (roleIndex === -1) {
      return false;
    }

    this.roles.splice(roleIndex, 1);
    return true;
  }


} 