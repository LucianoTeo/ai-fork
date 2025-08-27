import { Router } from 'express';
import { RoleController } from '../controllers/RoleController';
import { authenticateToken } from '../middleware/authMiddleware';
import { requirePermission } from '../middleware/permissionMiddleware';
import { PERMISSIONS } from '../../domain/constants/permissions';

export function createRoleRoutes(roleController: RoleController): Router {
  const router = Router();

  // Apply authentication middleware to all role routes
  router.use(authenticateToken);

  // GET /api/roles - Get all roles (requires role read permission)
  router.get('/', requirePermission(PERMISSIONS.ROLE_READ), (req, res) => roleController.getAllRoles(req, res));

  // GET /api/roles/:id - Get role by ID (requires role read permission)
  router.get('/:id', requirePermission(PERMISSIONS.ROLE_READ), (req, res) => roleController.getRoleById(req, res));

  // POST /api/roles - Create new role (requires role create permission)
  router.post('/', requirePermission(PERMISSIONS.ROLE_CREATE), (req, res) => roleController.createRole(req, res));

  // PUT /api/roles/:id - Update role (requires role update permission)
  router.put('/:id', requirePermission(PERMISSIONS.ROLE_UPDATE), (req, res) => roleController.updateRole(req, res));

  // DELETE /api/roles/:id - Delete role (requires role delete permission)
  router.delete('/:id', requirePermission(PERMISSIONS.ROLE_DELETE), (req, res) => roleController.deleteRole(req, res));

  return router;
} 