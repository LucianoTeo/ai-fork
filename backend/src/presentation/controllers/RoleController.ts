import { Request, Response } from 'express';
import { RoleService } from '../../application/services/RoleService';
import { CreateRoleRequest, UpdateRoleRequest } from '../../domain/entities/Role';

export class RoleController {
  constructor(private readonly roleService: RoleService) {}

  async getAllRoles(req: Request, res: Response): Promise<void> {
    try {
      const roles = await this.roleService.getAllRoles();
      res.status(200).json({
        success: true,
        data: roles,
        message: 'Roles retrieved successfully'
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Failed to retrieve roles',
        error: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  }

  async getRoleById(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const role = await this.roleService.getRoleById(id);

      if (!role) {
        res.status(404).json({
          success: false,
          message: 'Role not found'
        });
        return;
      }

      res.status(200).json({
        success: true,
        data: role,
        message: 'Role retrieved successfully'
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Failed to retrieve role',
        error: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  }

  async createRole(req: Request, res: Response): Promise<void> {
    try {
      const roleData: CreateRoleRequest = req.body;
      const newRole = await this.roleService.createRole(roleData);

      res.status(201).json({
        success: true,
        data: newRole,
        message: 'Role created successfully'
      });
    } catch (error) {
      const statusCode = error instanceof Error && error.message.includes('already exists') ? 409 : 400;
      res.status(statusCode).json({
        success: false,
        message: 'Failed to create role',
        error: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  }

  async updateRole(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const roleData: UpdateRoleRequest = req.body;
      const updatedRole = await this.roleService.updateRole(id, roleData);

      if (!updatedRole) {
        res.status(404).json({
          success: false,
          message: 'Role not found'
        });
        return;
      }

      res.status(200).json({
        success: true,
        data: updatedRole,
        message: 'Role updated successfully'
      });
    } catch (error) {
      const statusCode = error instanceof Error && error.message.includes('already taken') ? 409 : 400;
      res.status(statusCode).json({
        success: false,
        message: 'Failed to update role',
        error: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  }

  async deleteRole(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const deleted = await this.roleService.deleteRole(id);

      if (!deleted) {
        res.status(404).json({
          success: false,
          message: 'Role not found'
        });
        return;
      }

      res.status(200).json({
        success: true,
        message: 'Role deleted successfully'
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Failed to delete role',
        error: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  }
} 