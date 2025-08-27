import { describe, it, expect, beforeEach, vi } from 'vitest';
import { Request, Response } from 'express';
import { AuthController } from '../presentation/controllers/AuthController';
import { UserService } from '../application/services/UserService';
import { User, LoginRequest } from '../domain/entities/User';
import { JWTPayload } from '../infrastructure/utils/jwtUtils';

// Extend Request interface for testing
interface TestRequest extends Request {
  user?: JWTPayload;
}

// Mock JWTUtils
vi.mock('../infrastructure/utils/jwtUtils', () => ({
  JWTUtils: {
    generateToken: vi.fn().mockReturnValue('mock-jwt-token'),
    comparePassword: vi.fn().mockResolvedValue(true),
  },
}));

// Mock UserService
const mockUserService = {
  getUserByEmail: vi.fn(),
  getUserById: vi.fn(),
  createUser: vi.fn(),
} as unknown as UserService;

describe('AuthController', () => {
  let authController: AuthController;
  let mockRequest: Partial<TestRequest>;
  let mockResponse: Partial<Response>;
  let mockJson: ReturnType<typeof vi.fn>;
  let mockStatus: ReturnType<typeof vi.fn>;

  beforeEach(() => {
    authController = new AuthController(mockUserService);
    mockJson = vi.fn();
    mockStatus = vi.fn().mockReturnValue({ json: mockJson });
    
    mockRequest = {
      body: {},
    };
    
    mockResponse = {
      status: mockStatus as any,
      json: mockJson as any,
    };
    
    vi.clearAllMocks();
  });

  describe('login', () => {
    it('should login successfully with valid credentials', async () => {
      const loginData: LoginRequest = {
        email: 'john@example.com',
        password: 'password123',
      };

      const mockUser: User = {
        id: '1',
        name: 'John Doe',
        email: 'john@example.com',
        password: 'hashedPassword123',
        roleId: 'admin',
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      mockRequest.body = loginData;
      vi.mocked(mockUserService.getUserByEmail).mockResolvedValue(mockUser);

      await authController.login(mockRequest as Request, mockResponse as Response);

      expect(mockStatus).toHaveBeenCalledWith(200);
      expect(mockJson).toHaveBeenCalledWith({
        success: true,
        data: {
          user: {
            id: '1',
            name: 'John Doe',
            email: 'john@example.com',
            roleId: 'admin',
            createdAt: mockUser.createdAt,
            updatedAt: mockUser.updatedAt,
          },
          token: 'mock-jwt-token',
        },
        message: 'Login successful',
      });
    });

    it('should return 400 when email or password is missing', async () => {
      const loginData = {
        email: 'john@example.com',
        // password missing
      };

      mockRequest.body = loginData;

      await authController.login(mockRequest as Request, mockResponse as Response);

      expect(mockStatus).toHaveBeenCalledWith(400);
      expect(mockJson).toHaveBeenCalledWith({
        success: false,
        message: 'Email and password are required',
      });
    });

    it('should return 401 when user not found', async () => {
      const loginData: LoginRequest = {
        email: 'nonexistent@example.com',
        password: 'password123',
      };

      mockRequest.body = loginData;
      vi.mocked(mockUserService.getUserByEmail).mockResolvedValue(null);

      await authController.login(mockRequest as Request, mockResponse as Response);

      expect(mockStatus).toHaveBeenCalledWith(401);
      expect(mockJson).toHaveBeenCalledWith({
        success: false,
        message: 'Invalid credentials',
      });
    });
  });

  describe('register', () => {
    it('should register user successfully', async () => {
      const userData = {
        name: 'John Doe',
        email: 'john@example.com',
        password: 'password123',
        roleId: 'admin',
      };

      const mockUser: User = {
        id: '1',
        ...userData,
        password: 'hashedPassword123',
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      mockRequest.body = userData;
      vi.mocked(mockUserService.createUser).mockResolvedValue(mockUser);

      await authController.register(mockRequest as Request, mockResponse as Response);

      expect(mockStatus).toHaveBeenCalledWith(201);
      expect(mockJson).toHaveBeenCalledWith({
        success: true,
        data: {
          user: {
            id: '1',
            name: 'John Doe',
            email: 'john@example.com',
            roleId: 'admin',
            createdAt: mockUser.createdAt,
            updatedAt: mockUser.updatedAt,
          },
          token: 'mock-jwt-token',
        },
        message: 'User registered successfully',
      });
    });

    it('should return 409 when user already exists', async () => {
      const userData = {
        name: 'John Doe',
        email: 'existing@example.com',
        password: 'password123',
        roleId: 'admin',
      };

      mockRequest.body = userData;
      vi.mocked(mockUserService.createUser).mockRejectedValue(
        new Error('User with this email already exists')
      );

      await authController.register(mockRequest as Request, mockResponse as Response);

      expect(mockStatus).toHaveBeenCalledWith(409);
      expect(mockJson).toHaveBeenCalledWith({
        success: false,
        message: 'Registration failed',
        error: 'User with this email already exists',
      });
    });
  });

  describe('getProfile', () => {
    it('should return user profile when authenticated', async () => {
      const mockUser: User = {
        id: '1',
        name: 'John Doe',
        email: 'john@example.com',
        password: 'hashedPassword123',
        roleId: 'admin',
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      mockRequest.user = {
        userId: '1',
        email: 'john@example.com',
        roleId: 'admin',
        permissions: [],
      };

      vi.mocked(mockUserService.getUserById).mockResolvedValue(mockUser);

      await authController.getProfile(mockRequest as Request, mockResponse as Response);

      expect(mockStatus).toHaveBeenCalledWith(200);
      expect(mockJson).toHaveBeenCalledWith({
        success: true,
        data: {
          id: '1',
          name: 'John Doe',
          email: 'john@example.com',
          roleId: 'admin',
          createdAt: mockUser.createdAt,
          updatedAt: mockUser.updatedAt,
        },
        message: 'Profile retrieved successfully',
      });
    });

    it('should return 401 when user not authenticated', async () => {
      mockRequest.user = undefined;

      await authController.getProfile(mockRequest as Request, mockResponse as Response);

      expect(mockStatus).toHaveBeenCalledWith(401);
      expect(mockJson).toHaveBeenCalledWith({
        success: false,
        message: 'User not authenticated',
      });
    });

    it('should return 404 when user not found', async () => {
      mockRequest.user = {
        userId: '1',
        email: 'john@example.com',
        roleId: 'admin',
        permissions: [],
      };

      vi.mocked(mockUserService.getUserById).mockResolvedValue(null);

      await authController.getProfile(mockRequest as Request, mockResponse as Response);

      expect(mockStatus).toHaveBeenCalledWith(404);
      expect(mockJson).toHaveBeenCalledWith({
        success: false,
        message: 'User not found',
      });
    });
  });
}); 