# MultiVendor E-Commerce Platform

A complete multi-vendor e-commerce platform with a Node.js Express backend and Next.js frontend, built with TypeScript and following SOLID architecture principles.

## 🏗️ Project Structure

```
ai/
├── backend/          # Node.js Express API with SOLID architecture
│   ├── src/
│   │   ├── domain/           # Domain layer (entities, interfaces)
│   │   ├── application/      # Application layer (services, business logic)
│   │   ├── infrastructure/   # Infrastructure layer (repositories, external services)
│   │   ├── presentation/     # Presentation layer (controllers, routes)
│   │   └── __tests__/        # Test files
│   ├── package.json
│   └── tsconfig.json
└── frontend/         # Next.js 15 frontend with TypeScript
    ├── src/
    │   ├── app/              # Next.js App Router
    │   ├── components/       # Reusable components
    │   ├── lib/              # Utility libraries
    │   └── types/            # TypeScript type definitions
    ├── package.json
    └── tsconfig.json
```

## 🚀 Features

### Backend (Node.js Express)
- **SOLID Architecture**: Clean, maintainable, and scalable code structure
- **JWT Authentication**: Secure token-based authentication
- **Role-Based Access Control (RBAC)**: Granular permission system
- **Repository Pattern**: Abstract data access layer
- **TypeScript**: Full type safety and modern JavaScript features
- **Comprehensive Testing**: Unit tests with Vitest
- **Security**: Helmet, CORS, and input validation

### Frontend (Next.js 15)
- **Modern UI/UX**: Beautiful, responsive design with Tailwind CSS
- **Multi-Role Support**: Different interfaces for Sellers, Brokers, and Clients
- **Authentication**: JWT-based authentication with role-based access
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile
- **Type Safety**: Full TypeScript support for better development experience

## 🛠️ Tech Stack

### Backend
- **Framework**: Node.js Express
- **Language**: TypeScript
- **Testing**: Vitest
- **Authentication**: JWT + bcryptjs
- **Validation**: Zod
- **Security**: Helmet, CORS

### Frontend
- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Forms**: React Hook Form + Zod validation
- **HTTP Client**: Axios

## 📋 Prerequisites

- Node.js 18+
- npm or yarn

## 🛠️ Installation & Setup

### 1. Clone the Repository
```bash
git clone <repository-url>
cd ai
```

### 2. Backend Setup
```bash
cd backend
npm install
```

### 3. Frontend Setup
```bash
cd frontend
npm install
```

### 4. Environment Configuration

#### Backend (.env)
```bash
cd backend
# Create .env file with:
PORT=3000
JWT_SECRET=your-secret-key
JWT_EXPIRES_IN=24h
```

#### Frontend (.env.local)
```bash
cd frontend
# Create .env.local file with:
NEXT_PUBLIC_API_URL=http://localhost:3000/api
```

## 🏃‍♂️ Running the Application

### Development Mode

#### Start Backend
```bash
cd backend
npm run dev
```
Backend will be available at `http://localhost:3000`

#### Start Frontend
```bash
cd frontend
npm run dev
```
Frontend will be available at `http://localhost:3001`

### Production Mode

#### Build and Start Backend
```bash
cd backend
npm run build
npm start
```

#### Build and Start Frontend
```bash
cd frontend
npm run build
npm start
```

## 🧪 Testing

### Backend Tests
```bash
cd backend
npm test                    # Run tests
npm run test:watch         # Run tests in watch mode
npm run test:coverage      # Run tests with coverage
```

### Frontend Tests
```bash
cd frontend
npm test                   # Run tests
npm run type-check         # TypeScript type checking
```

## 🌐 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get user profile (protected)

### Users (Protected)
- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get user by ID
- `POST /api/users` - Create new user
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user

### Roles (Protected)
- `GET /api/roles` - Get all roles
- `GET /api/roles/:id` - Get role by ID
- `POST /api/roles` - Create new role
- `PUT /api/roles/:id` - Update role
- `DELETE /api/roles/:id` - Delete role

## 👥 User Roles & Permissions

### 🛡️ Admin
- Full system access with all permissions
- Can manage users, roles, and all system operations

### 💼 Seller
- Manage store and products
- View sales and analytics
- Handle customer orders
- User read access and profile management

### 🤝 Broker
- Connect buyers and sellers
- Track commissions and earnings
- Manage connections
- User read access and profile management

### 👤 Client
- Browse and purchase products
- View order history
- Manage profile and preferences
- Limited to client-specific operations

## 🎨 Frontend Features

### Authentication Pages
- **Sign In**: Email/password authentication with validation
- **Sign Up**: User registration with role selection
- **Form Validation**: Client-side validation with helpful error messages
- **Loading States**: Smooth user experience with loading indicators

### Dashboard
- **Role-Based Interface**: Different content for each user type
- **Responsive Design**: Works on all devices
- **Modern UI**: Beautiful gradients, shadows, and animations
- **Profile Management**: User information and settings

## 🔐 Security Features

- **JWT Authentication**: Secure token-based authentication
- **Password Hashing**: Bcrypt for secure password storage
- **Role-Based Access**: Granular permission system
- **Input Validation**: Server-side and client-side validation
- **CORS Protection**: Cross-origin resource sharing protection
- **Helmet Security**: Security headers and protection

## 📱 Responsive Design

The frontend is fully responsive and works perfectly on:
- Desktop computers
- Tablets
- Mobile phones
- All modern browsers

## 🚀 Deployment

### Backend Deployment
1. Build the project: `cd backend && npm run build`
2. Deploy the `dist/` folder to your server
3. Set environment variables
4. Start with: `npm start`

### Frontend Deployment

#### Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Set environment variables
4. Deploy automatically

#### Other Platforms
1. Build the project: `cd frontend && npm run build`
2. Deploy the `.next/` folder to your platform
3. Set environment variables

## 🔄 Development Workflow

1. **Backend Development**: Work in the `backend/` directory
2. **Frontend Development**: Work in the `frontend/` directory
3. **API Integration**: Frontend connects to backend via REST API
4. **Testing**: Run tests in both directories
5. **Deployment**: Deploy both applications separately

## 📚 Architecture Benefits

### Backend
- **Maintainability**: Clear separation of concerns
- **Testability**: Dependency injection and interfaces
- **Scalability**: Repository pattern allows easy database switching
- **Flexibility**: SOLID principles enable easy extension

### Frontend
- **Performance**: Next.js 15 with App Router
- **Type Safety**: Full TypeScript support
- **Developer Experience**: Hot reloading and fast builds
- **SEO Friendly**: Server-side rendering capabilities

## 🔄 Future Enhancements

### Backend
- Database integration (PostgreSQL, MongoDB)
- Refresh token implementation
- Password reset functionality
- Email verification
- Rate limiting
- Caching layer
- API documentation with Swagger

### Frontend
- Product catalog and search
- Shopping cart functionality
- Order management
- Payment integration
- Real-time notifications
- Advanced filtering and sorting
- Multi-language support

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Ensure all tests pass
6. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions, please open an issue in the repository. 