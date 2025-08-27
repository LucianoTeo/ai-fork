import { User, CreateUserRequest, UpdateUserRequest } from '../../domain/entities/User';
import { IUserRepository } from '../../domain/repositories/IUserRepository';
import { JWTUtils } from '../../infrastructure/utils/jwtUtils';

export class UserService {
  constructor(private readonly userRepository: IUserRepository) {}

  async getAllUsers(): Promise<User[]> {
    return await this.userRepository.findAll();
  }

  async getUserById(id: string): Promise<User | null> {
    if (!id) {
      throw new Error('User ID is required');
    }
    return await this.userRepository.findById(id);
  }

  async getUserByEmail(email: string): Promise<User | null> {
    if (!email) {
      throw new Error('Email is required');
    }
    return await this.userRepository.findByEmail(email);
  }

  async createUser(userData: CreateUserRequest): Promise<User> {
    if (!userData.name || !userData.email || !userData.password || !userData.roleId) {
      throw new Error('Name, email, password, and roleId are required');
    }

    // Check if user already exists
    const existingUser = await this.userRepository.findByEmail(userData.email);
    if (existingUser) {
      throw new Error('User with this email already exists');
    }

    // Hash password
    const hashedPassword = await JWTUtils.hashPassword(userData.password);
    const userDataWithHashedPassword = {
      ...userData,
      password: hashedPassword
    };

    return await this.userRepository.create(userDataWithHashedPassword);
  }

  async updateUser(id: string, userData: UpdateUserRequest): Promise<User | null> {
    if (!id) {
      throw new Error('User ID is required');
    }

    // Check if user exists
    const existingUser = await this.userRepository.findById(id);
    if (!existingUser) {
      throw new Error('User not found');
    }

    // If email is being updated, check if it's already taken
    if (userData.email && userData.email !== existingUser.email) {
      const userWithEmail = await this.userRepository.findByEmail(userData.email);
      if (userWithEmail) {
        throw new Error('Email is already taken');
      }
    }

    // Hash password if it's being updated
    let updatedUserData = { ...userData };
    if (userData.password) {
      const hashedPassword = await JWTUtils.hashPassword(userData.password);
      updatedUserData.password = hashedPassword;
    }

    return await this.userRepository.update(id, updatedUserData);
  }

  async deleteUser(id: string): Promise<boolean> {
    if (!id) {
      throw new Error('User ID is required');
    }

    const existingUser = await this.userRepository.findById(id);
    if (!existingUser) {
      throw new Error('User not found');
    }

    return await this.userRepository.delete(id);
  }
} 