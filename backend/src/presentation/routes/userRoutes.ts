import { Router } from 'express';
import { UserController } from '../controllers/UserController';
import { authenticateToken } from '../middleware/authMiddleware';
import { requirePermission, requireAnyPermission } from '../middleware/permissionMiddleware';
import { PERMISSIONS } from '../../domain/constants/permissions';

export function createUserRoutes(userController: UserController): Router {
  const router = Router();

  // Apply authentication middleware to all user routes
  router.use(authenticateToken);

  // GET /api/users - Get all users (requires user read permission)
  router.get('/', requirePermission(PERMISSIONS.USER_READ), (req, res) => userController.getAllUsers(req, res));

  // GET /api/users/:id - Get user by ID (requires user read permission)
  router.get('/:id', requirePermission(PERMISSIONS.USER_READ), (req, res) => userController.getUserById(req, res));

  // POST /api/users - Create new user (requires user create permission)
  router.post('/', requirePermission(PERMISSIONS.USER_CREATE), (req, res) => userController.createUser(req, res));

  // PUT /api/users/:id - Update user (requires user update permission)
  router.put('/:id', requirePermission(PERMISSIONS.USER_UPDATE), (req, res) => userController.updateUser(req, res));

  // DELETE /api/users/:id - Delete user (requires user delete permission)
  router.delete('/:id', requirePermission(PERMISSIONS.USER_DELETE), (req, res) => userController.deleteUser(req, res));

  return router;
} 