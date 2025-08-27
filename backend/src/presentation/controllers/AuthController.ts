import { Request, Response } from 'express';
import { UserService } from '../../application/services/UserService';
import { JWTUtils } from '../../infrastructure/utils/jwtUtils';
import { PermissionUtils } from '../../infrastructure/utils/permissionUtils';
import { LoginRequest, AuthResponse } from '../../domain/entities/User';

export class AuthController {
  constructor(private readonly userService: UserService) {}

  async login(req: Request, res: Response): Promise<void> {
    try {
      const loginData: LoginRequest = req.body;

      if (!loginData.email || !loginData.password) {
        res.status(400).json({
          success: false,
          message: 'Email and password are required'
        });
        return;
      }

      const user = await this.userService.getUserByEmail(loginData.email);
      if (!user) {
        res.status(401).json({
          success: false,
          message: 'Invalid credentials'
        });
        return;
      }

      const isPasswordValid = await JWTUtils.comparePassword(loginData.password, user.password);
      if (!isPasswordValid) {
        res.status(401).json({
          success: false,
          message: 'Invalid credentials'
        });
        return;
      }

      const userPermissions = PermissionUtils.getUserPermissions({
        userId: user.id,
        email: user.email,
        roleId: user.roleId,
        permissions: []
      });

      const token = JWTUtils.generateToken({
        userId: user.id,
        email: user.email,
        roleId: user.roleId,
        permissions: userPermissions
      });

      const { password, ...userWithoutPassword } = user;
      const authResponse: AuthResponse = {
        user: userWithoutPassword,
        token
      };

      res.status(200).json({
        success: true,
        data: authResponse,
        message: 'Login successful'
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Login failed',
        error: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  }

  async register(req: Request, res: Response): Promise<void> {
    try {
      const userData = req.body;
      const newUser = await this.userService.createUser(userData);

      const userPermissions = PermissionUtils.getUserPermissions({
        userId: newUser.id,
        email: newUser.email,
        roleId: newUser.roleId,
        permissions: []
      });

      const token = JWTUtils.generateToken({
        userId: newUser.id,
        email: newUser.email,
        roleId: newUser.roleId,
        permissions: userPermissions
      });

      const { password, ...userWithoutPassword } = newUser;
      const authResponse: AuthResponse = {
        user: userWithoutPassword,
        token
      };

      res.status(201).json({
        success: true,
        data: authResponse,
        message: 'User registered successfully'
      });
    } catch (error) {
      const statusCode = error instanceof Error && error.message.includes('already exists') ? 409 : 400;
      res.status(statusCode).json({
        success: false,
        message: 'Registration failed',
        error: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  }

  async getProfile(req: Request, res: Response): Promise<void> {
    try {
      if (!req.user) {
        res.status(401).json({
          success: false,
          message: 'User not authenticated'
        });
        return;
      }

      const user = await this.userService.getUserById(req.user.userId);
      if (!user) {
        res.status(404).json({
          success: false,
          message: 'User not found'
        });
        return;
      }

      const { password, ...userWithoutPassword } = user;
      res.status(200).json({
        success: true,
        data: userWithoutPassword,
        message: 'Profile retrieved successfully'
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Failed to retrieve profile',
        error: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  }
} 