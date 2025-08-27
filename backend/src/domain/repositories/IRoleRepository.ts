import { Role, CreateRoleRequest, UpdateRoleRequest } from '../entities/Role';

export interface IRoleRepository {
  findAll(): Promise<Role[]>;
  findById(id: string): Promise<Role | null>;
  findByName(name: string): Promise<Role | null>;
  create(roleData: CreateRoleRequest): Promise<Role>;
  update(id: string, roleData: UpdateRoleRequest): Promise<Role | null>;
  delete(id: string): Promise<boolean>;
} 