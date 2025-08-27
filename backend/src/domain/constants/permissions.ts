export const PERMISSIONS = {
  // User management
  USER_CREATE: 'user:create',
  USER_READ: 'user:read',
  USER_UPDATE: 'user:update',
  USER_DELETE: 'user:delete',
  USER_READ_ALL: 'user:read:all',
  
  // Role management
  ROLE_CREATE: 'role:create',
  ROLE_READ: 'role:read',
  ROLE_UPDATE: 'role:update',
  ROLE_DELETE: 'role:delete',
  ROLE_READ_ALL: 'role:read:all',
  
  // Business logic permissions
  SELLER_OPERATIONS: 'seller:operations',
  BROKER_OPERATIONS: 'broker:operations',
  CLIENT_OPERATIONS: 'client:operations',
  
  // Admin permissions
  ADMIN_ALL: 'admin:all',
  
  // Profile management
  PROFILE_READ: 'profile:read',
  PROFILE_UPDATE: 'profile:update',
  
  // System permissions
  SYSTEM_READ: 'system:read',
  SYSTEM_WRITE: 'system:write'
} as const;

export type Permission = typeof PERMISSIONS[keyof typeof PERMISSIONS]; 