import { Request, Response, NextFunction } from 'express';
import { PermissionUtils } from '../../infrastructure/utils/permissionUtils';
import { PERMISSIONS } from '../../domain/constants/permissions';

/**
 * Middleware to require a specific permission
 */
export const requirePermission = (permission: string) => {
  return (req: Request, res: Response, next: NextFunction): void => {
    if (!req.user) {
      res.status(401).json({
        success: false,
        message: 'Authentication required'
      });
      return;
    }

    if (!PermissionUtils.hasPermission(req.user, permission)) {
      res.status(403).json({
        success: false,
        message: 'Insufficient permissions',
        requiredPermission: permission
      });
      return;
    }

    next();
  };
};

/**
 * Middleware to require any of the specified permissions
 */
export const requireAnyPermission = (permissions: string[]) => {
  return (req: Request, res: Response, next: NextFunction): void => {
    if (!req.user) {
      res.status(401).json({
        success: false,
        message: 'Authentication required'
      });
      return;
    }

    if (!PermissionUtils.hasAnyPermission(req.user, permissions)) {
      res.status(403).json({
        success: false,
        message: 'Insufficient permissions',
        requiredPermissions: permissions
      });
      return;
    }

    next();
  };
};

/**
 * Middleware to require all of the specified permissions
 */
export const requireAllPermissions = (permissions: string[]) => {
  return (req: Request, res: Response, next: NextFunction): void => {
    if (!req.user) {
      res.status(401).json({
        success: false,
        message: 'Authentication required'
      });
      return;
    }

    if (!PermissionUtils.hasAllPermissions(req.user, permissions)) {
      res.status(403).json({
        success: false,
        message: 'Insufficient permissions',
        requiredPermissions: permissions
      });
      return;
    }

    next();
  };
};

/**
 * Middleware to require admin role
 */
export const requireAdmin = (req: Request, res: Response, next: NextFunction): void => {
  if (!req.user) {
    res.status(401).json({
      success: false,
      message: 'Authentication required'
    });
    return;
  }

  if (!PermissionUtils.hasPermission(req.user, PERMISSIONS.ADMIN_ALL)) {
    res.status(403).json({
      success: false,
      message: 'Admin access required'
    });
    return;
  }

  next();
};

/**
 * Middleware to check if user can access a specific resource
 */
export const requireResourceAccess = (resourceIdParam: string = 'id') => {
  return (req: Request, res: Response, next: NextFunction): void => {
    if (!req.user) {
      res.status(401).json({
        success: false,
        message: 'Authentication required'
      });
      return;
    }

    const resourceId = req.params[resourceIdParam];
    if (!resourceId) {
      res.status(400).json({
        success: false,
        message: 'Resource ID required'
      });
      return;
    }

    if (!PermissionUtils.canAccessResource(req.user, resourceId)) {
      res.status(403).json({
        success: false,
        message: 'Access to this resource is denied'
      });
      return;
    }

    next();
  };
}; 