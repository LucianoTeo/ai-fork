import { ROLES, ROLE_PERMISSIONS } from '../../domain/constants/roles';
import { InMemoryRoleRepository } from '../repositories/InMemoryRoleRepository';

export class RoleSeeder {
  constructor(private readonly roleRepository: InMemoryRoleRepository) {}

  async seedRoles(): Promise<void> {
    const roles = [
      {
        name: ROLES.ADMIN,
        description: 'Administrator with full system access',
        permissions: ROLE_PERMISSIONS[ROLES.ADMIN]
      },
      {
        name: ROLES.SELLER,
        description: 'Seller with client management and sales operations',
        permissions: ROLE_PERMISSIONS[ROLES.SELLER]
      },
      {
        name: ROLES.BROKER,
        description: 'Broker with client management and brokerage operations',
        permissions: ROLE_PERMISSIONS[ROLES.BROKER]
      },
      {
        name: ROLES.CLIENT,
        description: 'Client with limited access to their own data',
        permissions: ROLE_PERMISSIONS[ROLES.CLIENT]
      }
    ];

    for (const roleData of roles) {
      const existingRole = await this.roleRepository.findByName(roleData.name);
      if (!existingRole) {
        await this.roleRepository.create(roleData);
        console.log(`✅ Created role: ${roleData.name}`);
      } else {
        console.log(`⏭️  Role already exists: ${roleData.name}`);
      }
    }
  }
} 