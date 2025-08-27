import { describe, it, expect, beforeEach, vi } from 'vitest';
import { UserService } from '../application/services/UserService';
import { IUserRepository } from '../domain/repositories/IUserRepository';
import { User, CreateUserRequest, UpdateUserRequest } from '../domain/entities/User';
import { JWTUtils } from '../infrastructure/utils/jwtUtils';

// Mock JWTUtils
vi.mock('../infrastructure/utils/jwtUtils', () => ({
  JWTUtils: {
    hashPassword: vi.fn().mockResolvedValue('hashedPassword123'),
    comparePassword: vi.fn().mockResolvedValue(true),
  },
}));

// Mock repository
const mockUserRepository: IUserRepository = {
  findAll: vi.fn(),
  findById: vi.fn(),
  findByEmail: vi.fn(),
  create: vi.fn(),
  update: vi.fn(),
  delete: vi.fn(),
};

describe('UserService', () => {
  let userService: UserService;

  beforeEach(() => {
    userService = new UserService(mockUserRepository);
    vi.clearAllMocks();
  });

  describe('getAllUsers', () => {
    it('should return all users', async () => {
      const mockUsers: User[] = [
        {
          id: '1',
          name: 'John Doe',
          email: 'john@example.com',
          password: 'hashedPassword123',
          roleId: 'admin',
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      ];

      vi.mocked(mockUserRepository.findAll).mockResolvedValue(mockUsers);

      const result = await userService.getAllUsers();

      expect(result).toEqual(mockUsers);
      expect(mockUserRepository.findAll).toHaveBeenCalledOnce();
    });
  });

  describe('getUserById', () => {
    it('should return user when found', async () => {
      const mockUser: User = {
        id: '1',
        name: 'John Doe',
        email: 'john@example.com',
        password: 'hashedPassword123',
        roleId: 'admin',
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      vi.mocked(mockUserRepository.findById).mockResolvedValue(mockUser);

      const result = await userService.getUserById('1');

      expect(result).toEqual(mockUser);
      expect(mockUserRepository.findById).toHaveBeenCalledWith('1');
    });

    it('should return null when user not found', async () => {
      vi.mocked(mockUserRepository.findById).mockResolvedValue(null);

      const result = await userService.getUserById('1');

      expect(result).toBeNull();
    });

    it('should throw error when id is empty', async () => {
      await expect(userService.getUserById('')).rejects.toThrow('User ID is required');
    });
  });

  describe('createUser', () => {
    it('should create user successfully', async () => {
      const createUserData: CreateUserRequest = {
        name: 'John Doe',
        email: 'john@example.com',
        password: 'password123',
        roleId: 'admin',
      };

      const mockUser: User = {
        id: '1',
        ...createUserData,
        password: 'hashedPassword123',
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      vi.mocked(mockUserRepository.findByEmail).mockResolvedValue(null);
      vi.mocked(mockUserRepository.create).mockResolvedValue(mockUser);

      const result = await userService.createUser(createUserData);

      expect(result).toEqual(mockUser);
      expect(mockUserRepository.findByEmail).toHaveBeenCalledWith('john@example.com');
      expect(mockUserRepository.create).toHaveBeenCalledWith({
        ...createUserData,
        password: 'hashedPassword123'
      });
    });

    it('should throw error when required fields are missing', async () => {
      const createUserData = {
        name: 'John Doe',
        // email missing
        password: 'password123',
        roleId: 'admin',
      } as CreateUserRequest;

      await expect(userService.createUser(createUserData)).rejects.toThrow(
        'Name, email, password, and roleId are required'
      );
    });

    it('should throw error when user with email already exists', async () => {
      const createUserData: CreateUserRequest = {
        name: 'John Doe',
        email: 'john@example.com',
        password: 'password123',
        roleId: 'admin',
      };

      const existingUser: User = {
        id: '1',
        name: 'Existing User',
        email: 'john@example.com',
        password: 'hashedPassword123',
        roleId: 'user',
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      vi.mocked(mockUserRepository.findByEmail).mockResolvedValue(existingUser);

      await expect(userService.createUser(createUserData)).rejects.toThrow(
        'User with this email already exists'
      );
    });
  });

  describe('updateUser', () => {
    it('should update user successfully', async () => {
      const existingUser: User = {
        id: '1',
        name: 'John Doe',
        email: 'john@example.com',
        password: 'hashedPassword123',
        roleId: 'admin',
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      const updateData: UpdateUserRequest = {
        name: 'John Updated',
      };

      const updatedUser: User = {
        ...existingUser,
        ...updateData,
        updatedAt: new Date(),
      };

      vi.mocked(mockUserRepository.findById).mockResolvedValue(existingUser);
      vi.mocked(mockUserRepository.update).mockResolvedValue(updatedUser);

      const result = await userService.updateUser('1', updateData);

      expect(result).toEqual(updatedUser);
      expect(mockUserRepository.findById).toHaveBeenCalledWith('1');
      expect(mockUserRepository.update).toHaveBeenCalledWith('1', updateData);
    });

    it('should throw error when user not found', async () => {
      vi.mocked(mockUserRepository.findById).mockResolvedValue(null);

      await expect(userService.updateUser('1', { name: 'Updated' })).rejects.toThrow(
        'User not found'
      );
    });

    it('should throw error when email is already taken', async () => {
      const existingUser: User = {
        id: '1',
        name: 'John Doe',
        email: 'john@example.com',
        password: 'hashedPassword123',
        roleId: 'admin',
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      const userWithEmail: User = {
        id: '2',
        name: 'Another User',
        email: 'newemail@example.com',
        password: 'hashedPassword123',
        roleId: 'user',
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      vi.mocked(mockUserRepository.findById).mockResolvedValue(existingUser);
      vi.mocked(mockUserRepository.findByEmail).mockResolvedValue(userWithEmail);

      await expect(
        userService.updateUser('1', { email: 'newemail@example.com' })
      ).rejects.toThrow('Email is already taken');
    });
  });

  describe('deleteUser', () => {
    it('should delete user successfully', async () => {
      const existingUser: User = {
        id: '1',
        name: 'John Doe',
        email: 'john@example.com',
        password: 'hashedPassword123',
        roleId: 'admin',
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      vi.mocked(mockUserRepository.findById).mockResolvedValue(existingUser);
      vi.mocked(mockUserRepository.delete).mockResolvedValue(true);

      const result = await userService.deleteUser('1');

      expect(result).toBe(true);
      expect(mockUserRepository.findById).toHaveBeenCalledWith('1');
      expect(mockUserRepository.delete).toHaveBeenCalledWith('1');
    });

    it('should throw error when user not found', async () => {
      vi.mocked(mockUserRepository.findById).mockResolvedValue(null);

      await expect(userService.deleteUser('1')).rejects.toThrow('User not found');
    });
  });
}); 