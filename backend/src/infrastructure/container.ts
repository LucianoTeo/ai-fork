import { InMemoryUserRepository } from './repositories/InMemoryUserRepository';
import { InMemoryRoleRepository } from './repositories/InMemoryRoleRepository';
import { UserService } from '../application/services/UserService';
import { RoleService } from '../application/services/RoleService';
import { UserController } from '../presentation/controllers/UserController';
import { RoleController } from '../presentation/controllers/RoleController';
import { AuthController } from '../presentation/controllers/AuthController';
import { RoleSeeder } from './seeders/roleSeeder';

export class Container {
  private static instance: Container;
  private userRepository: InMemoryUserRepository;
  private roleRepository: InMemoryRoleRepository;
  private userService: UserService;
  private roleService: RoleService;
  private userController: UserController;
  private roleController: RoleController;
  private authController: AuthController;
  private roleSeeder: RoleSeeder;

  private constructor() {
    // Initialize repositories
    this.userRepository = new InMemoryUserRepository();
    this.roleRepository = new InMemoryRoleRepository();

    // Initialize services with repositories
    this.userService = new UserService(this.userRepository);
    this.roleService = new RoleService(this.roleRepository);

    // Initialize controllers with services
    this.userController = new UserController(this.userService);
    this.roleController = new RoleController(this.roleService);
    this.authController = new AuthController(this.userService);

    // Initialize seeders
    this.roleSeeder = new RoleSeeder(this.roleRepository);
  }

  public static getInstance(): Container {
    if (!Container.instance) {
      Container.instance = new Container();
    }
    return Container.instance;
  }

  public getUserController(): UserController {
    return this.userController;
  }

  public getRoleController(): RoleController {
    return this.roleController;
  }

  public getAuthController(): AuthController {
    return this.authController;
  }

  public getRoleSeeder(): RoleSeeder {
    return this.roleSeeder;
  }

  public getUserService(): UserService {
    return this.userService;
  }

  public getRoleService(): RoleService {
    return this.roleService;
  }

  public getUserRepository(): InMemoryUserRepository {
    return this.userRepository;
  }

  public getRoleRepository(): InMemoryRoleRepository {
    return this.roleRepository;
  }
} 