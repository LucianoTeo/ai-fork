import { ROLE_PERMISSIONS, ROLES } from '../../domain/constants/roles';
import { PERMISSIONS } from '../../domain/constants/permissions';
import { JWTPayload } from './jwtUtils';

export class PermissionUtils {
  /**
   * Get permissions for a specific role
   */
  static getRolePermissions(roleId: string): string[] {
    const role = Object.values(ROLES).find(r => r === roleId);
    if (!role) {
      return [];
    }
    return ROLE_PERMISSIONS[role] || [];
  }

  /**
   * Check if a user has a specific permission
   */
  static hasPermission(user: JWTPayload, permission: string): boolean {
    const userPermissions = this.getRolePermissions(user.roleId);
    
    // Admin has all permissions
    if (userPermissions.includes(PERMISSIONS.ADMIN_ALL)) {
      return true;
    }
    
    return userPermissions.includes(permission);
  }

  /**
   * Check if a user has any of the specified permissions
   */
  static hasAnyPermission(user: JWTPayload, permissions: string[]): boolean {
    return permissions.some(permission => this.hasPermission(user, permission));
  }

  /**
   * Check if a user has all of the specified permissions
   */
  static hasAllPermissions(user: JWTPayload, permissions: string[]): boolean {
    return permissions.every(permission => this.hasPermission(user, permission));
  }

  /**
   * Get all permissions for a user
   */
  static getUserPermissions(user: JWTPayload): string[] {
    return this.getRolePermissions(user.roleId);
  }

  /**
   * Check if user can access a specific resource
   */
  static canAccessResource(user: JWTPayload, resourceOwnerId: string): boolean {
    // Admin can access all resources
    if (this.hasPermission(user, PERMISSIONS.ADMIN_ALL)) {
      return true;
    }
    
    // Users can access their own resources
    return user.userId === resourceOwnerId;
  }

  /**
   * Check if user can manage other users
   */
  static canManageUsers(user: JWTPayload): boolean {
    return this.hasAnyPermission(user, [
      PERMISSIONS.USER_CREATE,
      PERMISSIONS.USER_UPDATE,
      PERMISSIONS.USER_DELETE
    ]);
  }

  /**
   * Check if user can manage roles
   */
  static canManageRoles(user: JWTPayload): boolean {
    return this.hasAnyPermission(user, [
      PERMISSIONS.ROLE_CREATE,
      PERMISSIONS.ROLE_UPDATE,
      PERMISSIONS.ROLE_DELETE
    ]);
  }
} 