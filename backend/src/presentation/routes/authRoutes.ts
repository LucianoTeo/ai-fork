import { Router } from 'express';
import { AuthController } from '../controllers/AuthController';
import { authenticateToken } from '../middleware/authMiddleware';
import { requirePermission } from '../middleware/permissionMiddleware';
import { PERMISSIONS } from '../../domain/constants/permissions';

export function createAuthRoutes(authController: AuthController): Router {
  const router = Router();

  // POST /api/auth/login - User login
  router.post('/login', (req, res) => authController.login(req, res));

  // POST /api/auth/register - User registration
  router.post('/register', (req, res) => authController.register(req, res));

  // GET /api/auth/profile - Get user profile (protected)
  router.get('/profile', authenticateToken, requirePermission(PERMISSIONS.PROFILE_READ), (req, res) => authController.getProfile(req, res));

  return router;
} 