import { describe, it, expect, beforeEach, vi } from 'vitest';
import { RoleService } from '../application/services/RoleService';
import { IRoleRepository } from '../domain/repositories/IRoleRepository';
import { Role, CreateRoleRequest, UpdateRoleRequest } from '../domain/entities/Role';

// Mock repository
const mockRoleRepository: IRoleRepository = {
  findAll: vi.fn(),
  findById: vi.fn(),
  findByName: vi.fn(),
  create: vi.fn(),
  update: vi.fn(),
  delete: vi.fn(),
};

describe('RoleService', () => {
  let roleService: RoleService;

  beforeEach(() => {
    roleService = new RoleService(mockRoleRepository);
    vi.clearAllMocks();
  });

  describe('getAllRoles', () => {
    it('should return all roles', async () => {
      const mockRoles: Role[] = [
        {
          id: '1',
          name: 'Admin',
          description: 'Administrator role',
          permissions: ['read', 'write', 'delete'],
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      ];

      vi.mocked(mockRoleRepository.findAll).mockResolvedValue(mockRoles);

      const result = await roleService.getAllRoles();

      expect(result).toEqual(mockRoles);
      expect(mockRoleRepository.findAll).toHaveBeenCalledOnce();
    });
  });

  describe('getRoleById', () => {
    it('should return role when found', async () => {
      const mockRole: Role = {
        id: '1',
        name: 'Admin',
        description: 'Administrator role',
        permissions: ['read', 'write', 'delete'],
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      vi.mocked(mockRoleRepository.findById).mockResolvedValue(mockRole);

      const result = await roleService.getRoleById('1');

      expect(result).toEqual(mockRole);
      expect(mockRoleRepository.findById).toHaveBeenCalledWith('1');
    });

    it('should return null when role not found', async () => {
      vi.mocked(mockRoleRepository.findById).mockResolvedValue(null);

      const result = await roleService.getRoleById('1');

      expect(result).toBeNull();
    });

    it('should throw error when id is empty', async () => {
      await expect(roleService.getRoleById('')).rejects.toThrow('Role ID is required');
    });
  });

  describe('createRole', () => {
    it('should create role successfully', async () => {
      const createRoleData: CreateRoleRequest = {
        name: 'Admin',
        description: 'Administrator role',
        permissions: ['read', 'write', 'delete'],
      };

      const mockRole: Role = {
        id: '1',
        ...createRoleData,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      vi.mocked(mockRoleRepository.findByName).mockResolvedValue(null);
      vi.mocked(mockRoleRepository.create).mockResolvedValue(mockRole);

      const result = await roleService.createRole(createRoleData);

      expect(result).toEqual(mockRole);
      expect(mockRoleRepository.findByName).toHaveBeenCalledWith('Admin');
      expect(mockRoleRepository.create).toHaveBeenCalledWith(createRoleData);
    });

    it('should throw error when required fields are missing', async () => {
      const createRoleData = {
        name: 'Admin',
        // description missing
        permissions: ['read'],
      } as CreateRoleRequest;

      await expect(roleService.createRole(createRoleData)).rejects.toThrow(
        'Name and description are required'
      );
    });

    it('should throw error when role with name already exists', async () => {
      const createRoleData: CreateRoleRequest = {
        name: 'Admin',
        description: 'Administrator role',
        permissions: ['read', 'write', 'delete'],
      };

      const existingRole: Role = {
        id: '1',
        name: 'Admin',
        description: 'Existing role',
        permissions: ['read'],
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      vi.mocked(mockRoleRepository.findByName).mockResolvedValue(existingRole);

      await expect(roleService.createRole(createRoleData)).rejects.toThrow(
        'Role with this name already exists'
      );
    });
  });

  describe('updateRole', () => {
    it('should update role successfully', async () => {
      const existingRole: Role = {
        id: '1',
        name: 'Admin',
        description: 'Administrator role',
        permissions: ['read', 'write'],
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      const updateData: UpdateRoleRequest = {
        description: 'Updated administrator role',
      };

      const updatedRole: Role = {
        ...existingRole,
        ...updateData,
        updatedAt: new Date(),
      };

      vi.mocked(mockRoleRepository.findById).mockResolvedValue(existingRole);
      vi.mocked(mockRoleRepository.update).mockResolvedValue(updatedRole);

      const result = await roleService.updateRole('1', updateData);

      expect(result).toEqual(updatedRole);
      expect(mockRoleRepository.findById).toHaveBeenCalledWith('1');
      expect(mockRoleRepository.update).toHaveBeenCalledWith('1', updateData);
    });

    it('should throw error when role not found', async () => {
      vi.mocked(mockRoleRepository.findById).mockResolvedValue(null);

      await expect(roleService.updateRole('1', { name: 'Updated' })).rejects.toThrow(
        'Role not found'
      );
    });

    it('should throw error when name is already taken', async () => {
      const existingRole: Role = {
        id: '1',
        name: 'Admin',
        description: 'Administrator role',
        permissions: ['read', 'write'],
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      const roleWithName: Role = {
        id: '2',
        name: 'NewRole',
        description: 'Another role',
        permissions: ['read'],
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      vi.mocked(mockRoleRepository.findById).mockResolvedValue(existingRole);
      vi.mocked(mockRoleRepository.findByName).mockResolvedValue(roleWithName);

      await expect(
        roleService.updateRole('1', { name: 'NewRole' })
      ).rejects.toThrow('Role name is already taken');
    });
  });

  describe('deleteRole', () => {
    it('should delete role successfully', async () => {
      const existingRole: Role = {
        id: '1',
        name: 'Admin',
        description: 'Administrator role',
        permissions: ['read', 'write', 'delete'],
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      vi.mocked(mockRoleRepository.findById).mockResolvedValue(existingRole);
      vi.mocked(mockRoleRepository.delete).mockResolvedValue(true);

      const result = await roleService.deleteRole('1');

      expect(result).toBe(true);
      expect(mockRoleRepository.findById).toHaveBeenCalledWith('1');
      expect(mockRoleRepository.delete).toHaveBeenCalledWith('1');
    });

    it('should throw error when role not found', async () => {
      vi.mocked(mockRoleRepository.findById).mockResolvedValue(null);

      await expect(roleService.deleteRole('1')).rejects.toThrow('Role not found');
    });
  });
}); 