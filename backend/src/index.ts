import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import { Container } from './infrastructure/container';
import { createUserRoutes } from './presentation/routes/userRoutes';
import { createRoleRoutes } from './presentation/routes/roleRoutes';
import { createAuthRoutes } from './presentation/routes/authRoutes';

class App {
  private app: express.Application;
  private port: number;

  constructor() {
    this.app = express();
    this.port = parseInt(process.env.PORT || '3333', 10);
    this.initializeMiddleware();
    this.initializeRoutes();
  }

  private initializeMiddleware(): void {
    // Security middleware
    this.app.use(helmet());
    
    // CORS middleware
    this.app.use(cors());
    
    // Logging middleware
    this.app.use(morgan('combined'));
    
    // Body parsing middleware
    this.app.use(express.json());
    this.app.use(express.urlencoded({ extended: true }));
  }

  private async initializeRoutes(): Promise<void> {
    const container = Container.getInstance();

    // Seed roles on startup
    try {
      await container.getRoleSeeder().seedRoles();
      console.log('🎭 Roles seeded successfully');
    } catch (error) {
      console.error('❌ Error seeding roles:', error);
    }

    // Health check endpoint
    this.app.get('/health', (req, res) => {
      res.status(200).json({
        status: 'OK',
        timestamp: new Date().toISOString(),
        uptime: process.uptime()
      });
    });

    // API routes
    this.app.use('/api/auth', createAuthRoutes(container.getAuthController()));
    this.app.use('/api/users', createUserRoutes(container.getUserController()));
    this.app.use('/api/roles', createRoleRoutes(container.getRoleController()));

    // 404 handler
    this.app.use('*', (req, res) => {
      res.status(404).json({
        success: false,
        message: 'Route not found'
      });
    });

    // Global error handler
    this.app.use((error: Error, req: express.Request, res: express.Response, next: express.NextFunction) => {
      console.error('Global error handler:', error);
      res.status(500).json({
        success: false,
        message: 'Internal server error',
        error: process.env.NODE_ENV === 'development' ? error.message : 'Something went wrong'
      });
    });
  }

  public async start(): Promise<void> {
    await this.initializeRoutes();
    
    this.app.listen(this.port, () => {
      console.log(`🚀 Server is running on port ${this.port}`);
      console.log(`📊 Health check: http://localhost:${this.port}/health`);
      console.log(`🔐 Auth API: http://localhost:${this.port}/api/auth`);
      console.log(`👥 Users API: http://localhost:${this.port}/api/users`);
      console.log(`🔐 Roles API: http://localhost:${this.port}/api/roles`);
    });
  }
}

// Start the application
const app = new App();
app.start().catch((error) => {
  console.error('❌ Failed to start application:', error);
  process.exit(1);
}); 