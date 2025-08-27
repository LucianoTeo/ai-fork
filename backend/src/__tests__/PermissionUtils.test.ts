import { describe, it, expect, beforeEach, vi } from 'vitest';
import { PermissionUtils } from '../infrastructure/utils/permissionUtils';
import { PERMISSIONS } from '../domain/constants/permissions';
import { ROLES } from '../domain/constants/roles';
import { JWTPayload } from '../infrastructure/utils/jwtUtils';

describe('PermissionUtils', () => {
  let adminUser: JWTPayload;
  let sellerUser: JWTPayload;
  let brokerUser: JWTPayload;
  let clientUser: JWTPayload;

  beforeEach(() => {
    adminUser = {
      userId: '1',
      email: 'admin@example.com',
      roleId: ROLES.ADMIN,
      permissions: []
    };

    sellerUser = {
      userId: '2',
      email: 'seller@example.com',
      roleId: ROLES.SELLER,
      permissions: []
    };

    brokerUser = {
      userId: '3',
      email: 'broker@example.com',
      roleId: ROLES.BROKER,
      permissions: []
    };

    clientUser = {
      userId: '4',
      email: 'client@example.com',
      roleId: ROLES.CLIENT,
      permissions: []
    };
  });

  describe('getRolePermissions', () => {
    it('should return admin permissions', () => {
      const permissions = PermissionUtils.getRolePermissions(ROLES.ADMIN);
      expect(permissions).toContain(PERMISSIONS.ADMIN_ALL);
      expect(permissions).toContain(PERMISSIONS.USER_CREATE);
      expect(permissions).toContain(PERMISSIONS.USER_READ);
      expect(permissions).toContain(PERMISSIONS.USER_UPDATE);
      expect(permissions).toContain(PERMISSIONS.USER_DELETE);
    });

    it('should return seller permissions', () => {
      const permissions = PermissionUtils.getRolePermissions(ROLES.SELLER);
      expect(permissions).toContain(PERMISSIONS.USER_READ);
      expect(permissions).toContain(PERMISSIONS.SELLER_OPERATIONS);
      expect(permissions).toContain(PERMISSIONS.CLIENT_OPERATIONS);
      expect(permissions).not.toContain(PERMISSIONS.ADMIN_ALL);
    });

    it('should return broker permissions', () => {
      const permissions = PermissionUtils.getRolePermissions(ROLES.BROKER);
      expect(permissions).toContain(PERMISSIONS.USER_READ);
      expect(permissions).toContain(PERMISSIONS.BROKER_OPERATIONS);
      expect(permissions).toContain(PERMISSIONS.CLIENT_OPERATIONS);
      expect(permissions).not.toContain(PERMISSIONS.ADMIN_ALL);
    });

    it('should return client permissions', () => {
      const permissions = PermissionUtils.getRolePermissions(ROLES.CLIENT);
      expect(permissions).toContain(PERMISSIONS.CLIENT_OPERATIONS);
      expect(permissions).not.toContain(PERMISSIONS.USER_READ);
      expect(permissions).not.toContain(PERMISSIONS.ADMIN_ALL);
    });

    it('should return empty array for invalid role', () => {
      const permissions = PermissionUtils.getRolePermissions('invalid-role');
      expect(permissions).toEqual([]);
    });
  });

  describe('hasPermission', () => {
    it('should return true for admin with any permission', () => {
      expect(PermissionUtils.hasPermission(adminUser, PERMISSIONS.USER_CREATE)).toBe(true);
      expect(PermissionUtils.hasPermission(adminUser, PERMISSIONS.ROLE_DELETE)).toBe(true);
      expect(PermissionUtils.hasPermission(adminUser, PERMISSIONS.CLIENT_OPERATIONS)).toBe(true);
    });

    it('should return true for seller with seller permissions', () => {
      expect(PermissionUtils.hasPermission(sellerUser, PERMISSIONS.USER_READ)).toBe(true);
      expect(PermissionUtils.hasPermission(sellerUser, PERMISSIONS.SELLER_OPERATIONS)).toBe(true);
      expect(PermissionUtils.hasPermission(sellerUser, PERMISSIONS.CLIENT_OPERATIONS)).toBe(true);
    });

    it('should return false for seller without admin permissions', () => {
      expect(PermissionUtils.hasPermission(sellerUser, PERMISSIONS.USER_CREATE)).toBe(false);
      expect(PermissionUtils.hasPermission(sellerUser, PERMISSIONS.ADMIN_ALL)).toBe(false);
      expect(PermissionUtils.hasPermission(sellerUser, PERMISSIONS.ROLE_DELETE)).toBe(false);
    });

    it('should return true for broker with broker permissions', () => {
      expect(PermissionUtils.hasPermission(brokerUser, PERMISSIONS.USER_READ)).toBe(true);
      expect(PermissionUtils.hasPermission(brokerUser, PERMISSIONS.BROKER_OPERATIONS)).toBe(true);
      expect(PermissionUtils.hasPermission(brokerUser, PERMISSIONS.CLIENT_OPERATIONS)).toBe(true);
    });

    it('should return false for broker without seller permissions', () => {
      expect(PermissionUtils.hasPermission(brokerUser, PERMISSIONS.SELLER_OPERATIONS)).toBe(false);
      expect(PermissionUtils.hasPermission(brokerUser, PERMISSIONS.USER_CREATE)).toBe(false);
    });

    it('should return true for client with client permissions', () => {
      expect(PermissionUtils.hasPermission(clientUser, PERMISSIONS.CLIENT_OPERATIONS)).toBe(true);
    });

    it('should return false for client without other permissions', () => {
      expect(PermissionUtils.hasPermission(clientUser, PERMISSIONS.USER_READ)).toBe(false);
      expect(PermissionUtils.hasPermission(clientUser, PERMISSIONS.SELLER_OPERATIONS)).toBe(false);
      expect(PermissionUtils.hasPermission(clientUser, PERMISSIONS.BROKER_OPERATIONS)).toBe(false);
    });
  });

  describe('hasAnyPermission', () => {
    it('should return true if user has any of the permissions', () => {
      expect(PermissionUtils.hasAnyPermission(sellerUser, [
        PERMISSIONS.USER_READ,
        PERMISSIONS.USER_CREATE
      ])).toBe(true);

      expect(PermissionUtils.hasAnyPermission(sellerUser, [
        PERMISSIONS.USER_CREATE,
        PERMISSIONS.ROLE_DELETE
      ])).toBe(false);
    });

    it('should return true for admin with any permission list', () => {
      expect(PermissionUtils.hasAnyPermission(adminUser, [
        PERMISSIONS.USER_CREATE,
        PERMISSIONS.ROLE_DELETE
      ])).toBe(true);
    });
  });

  describe('hasAllPermissions', () => {
    it('should return true if user has all permissions', () => {
      expect(PermissionUtils.hasAllPermissions(sellerUser, [
        PERMISSIONS.USER_READ,
        PERMISSIONS.SELLER_OPERATIONS
      ])).toBe(true);
    });

    it('should return false if user missing any permission', () => {
      expect(PermissionUtils.hasAllPermissions(sellerUser, [
        PERMISSIONS.USER_READ,
        PERMISSIONS.USER_CREATE
      ])).toBe(false);
    });

    it('should return true for admin with any permission list', () => {
      expect(PermissionUtils.hasAllPermissions(adminUser, [
        PERMISSIONS.USER_CREATE,
        PERMISSIONS.ROLE_DELETE
      ])).toBe(true);
    });
  });

  describe('getUserPermissions', () => {
    it('should return all permissions for admin', () => {
      const permissions = PermissionUtils.getUserPermissions(adminUser);
      expect(permissions).toContain(PERMISSIONS.ADMIN_ALL);
      expect(permissions).toContain(PERMISSIONS.USER_CREATE);
      expect(permissions).toContain(PERMISSIONS.USER_READ);
    });

    it('should return seller permissions for seller', () => {
      const permissions = PermissionUtils.getUserPermissions(sellerUser);
      expect(permissions).toContain(PERMISSIONS.USER_READ);
      expect(permissions).toContain(PERMISSIONS.SELLER_OPERATIONS);
      expect(permissions).not.toContain(PERMISSIONS.ADMIN_ALL);
    });
  });

  describe('canAccessResource', () => {
    it('should return true for admin accessing any resource', () => {
      expect(PermissionUtils.canAccessResource(adminUser, 'any-resource-id')).toBe(true);
    });

    it('should return true for user accessing their own resource', () => {
      expect(PermissionUtils.canAccessResource(sellerUser, sellerUser.userId)).toBe(true);
    });

    it('should return false for user accessing other resource', () => {
      expect(PermissionUtils.canAccessResource(sellerUser, 'other-user-id')).toBe(false);
    });
  });

  describe('canManageUsers', () => {
    it('should return true for admin', () => {
      expect(PermissionUtils.canManageUsers(adminUser)).toBe(true);
    });

    it('should return false for seller', () => {
      expect(PermissionUtils.canManageUsers(sellerUser)).toBe(false);
    });

    it('should return false for broker', () => {
      expect(PermissionUtils.canManageUsers(brokerUser)).toBe(false);
    });

    it('should return false for client', () => {
      expect(PermissionUtils.canManageUsers(clientUser)).toBe(false);
    });
  });

  describe('canManageRoles', () => {
    it('should return true for admin', () => {
      expect(PermissionUtils.canManageRoles(adminUser)).toBe(true);
    });

    it('should return false for seller', () => {
      expect(PermissionUtils.canManageRoles(sellerUser)).toBe(false);
    });

    it('should return false for broker', () => {
      expect(PermissionUtils.canManageRoles(brokerUser)).toBe(false);
    });

    it('should return false for client', () => {
      expect(PermissionUtils.canManageRoles(clientUser)).toBe(false);
    });
  });
}); 