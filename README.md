<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" /></a>
</p>

<h1 align="center">NestJS Learning Backend</h1>

<p align="center">
A comprehensive learning example demonstrating core NestJS concepts with practical implementation and mock data.
</p>

---

## 📋 Project Overview

This project serves as an educational backend built with NestJS, covering essential framework concepts:

### Implemented NestJS Concepts

- **Decorators** - Class and method decorators (`@Controller`, `@Get`, `@Post`, `@UseGuards`, etc.)
- **Modules** - Feature modules (`EpisodesModule`, `TopicsModule`, `ConfigModule`) with proper imports and exports
- **Controllers** - Request handlers with routing and parameter decorators
- **Providers** - Services using dependency injection pattern
- **Dependency Injection** - Constructor-based DI for loose coupling
- **Error Handling** - Custom exceptions and error responses
- **Pipes** - Input validation and transformation (e.g., `ParseIdPipe`)
- **Guards** - Access control with `AuthGuard` and `AdminGuard`
- **Testing** - Unit tests and E2E tests with Jest and Supertest

---

## 🚀 Quick Start

### Installation

```bash
pnpm install
```

### Running the Application

```bash
# Development mode with hot reload
pnpm run start:dev

# Production build
pnpm run build
pnpm run start:prod

# Debug mode
pnpm run start:debug
```

The API will be available at `http://localhost:3000`

---

## 🧪 Testing

```bash
# Unit tests
pnpm run test

# Unit tests in watch mode
pnpm run test:watch

# Test coverage report
pnpm run test:cov

# E2E tests
pnpm run test:e2e
```

---

## 📚 API Endpoints

### Root Endpoint
```
GET  /                      Get API information
```

### Episodes Module
```
GET    /episodes            Get all episodes (with optional sort parameter)
GET    /episodes/featured   Get featured episodes only
GET    /episodes/:id        Get episode by ID
POST   /episodes            Create new episode (Admin only)
PATCH  /episodes/:id        Update episode (Admin only)
DELETE /episodes/:id        Delete episode (Admin only)
```

### Topics Module
```
GET    /topics              Get all topics
GET    /topics/:id          Get topic by ID
POST   /topics              Create new topic (Admin only)
PATCH  /topics/:id          Update topic (Admin only)
DELETE /topics/:id          Delete topic (Admin only)
```

---

## 🛡️ Authentication & Authorization

### Admin Guard
Required header for admin-only endpoints:
```
x-admin: true
```

### Auth Guard
(Available for future implementation)
```
Authorization: Bearer <token>
```

**Example Request:**
```bash
curl -X POST http://localhost:3000/episodes \
  -H "x-admin: true" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Advanced NestJS",
    "description": "Learn advanced concepts",
    "duration": 120,
    "topicId": "1"
  }'
```

---

## 📁 Project Structure

```
src/
├── app.controller.ts           # Root controller
├── app.service.ts              # Root service
├── app.module.ts               # Root module
├── main.ts                     # Application entry point
├── common/
│   ├── exceptions/
│   │   ├── not-found.exception.ts
│   │   └── bad-request.exception.ts
│   ├── guards/
│   │   ├── admin.guard.ts      # Admin access control
│   │   └── auth.guard.ts       # Authentication guard
│   └── pipes/
│       └── parse-id.pipe.ts    # ID validation pipe
├── episodes/
│   ├── episodes.controller.ts  # Episode endpoints
│   ├── episodes.service.ts     # Episode business logic
│   ├── episodes.module.ts      # Episode module
│   ├── episodes.*.spec.ts      # Unit tests
│   ├── dto/
│   │   ├── create-episode.dto.ts
│   │   └── update-episode.dto.ts
│   └── entity/
│       └── episode.entity.ts
├── topics/
│   ├── topics.controller.ts    # Topic endpoints
│   ├── topics.service.ts       # Topic business logic
│   ├── topics.module.ts        # Topic module
│   ├── topics.*.spec.ts        # Unit tests
│   ├── dto/
│   │   ├── create-topic.dto.ts
│   │   └── update-topic.dto.ts
│   └── entity/
│       └── topic.entity.ts
└── config/
    └── config.module.ts        # Configuration module
```

---

## 🔑 Key Features Explained

### 1. Decorators
Decorators are used throughout the application to add metadata and functionality:
- `@Controller('episodes')` - Marks a class as a controller with route prefix
- `@Get()`, `@Post()` - HTTP method decorators
- `@Param()`, `@Body()`, `@Query()` - Parameter decorators
- `@UseGuards()` - Applies guards to routes

### 2. Modules
Modules organize related components and their dependencies:
```typescript
@Module({
  controllers: [EpisodesController],
  providers: [EpisodesService],
})
export class EpisodesModule {}
```

### 3. Dependency Injection
Services are injected via constructor:
```typescript
constructor(private readonly episodesService: EpisodesService) {}
```

### 4. Pipes
Transform and validate request data:
```typescript
@Get(':id')
findById(@Param('id', ParseIdPipe) id: string) {
  return this.episodesService.findById(id);
}
```

### 5. Guards
Control access to routes:
```typescript
@Post()
@UseGuards(AdminGuard)
create(@Body() createEpisodeDto: CreateEpisodeDto) {
  return this.episodesService.create(createEpisodeDto);
}
```

### 6. Error Handling
Custom exceptions for consistent error responses:
```typescript
throw new NotFoundException(`Episode with ID ${id} not found`);
```

---

## 📦 Mock Data

The application includes pre-seeded mock data:

### Episodes
- Getting Started with NestJS (Featured)
- Building RESTful APIs (Featured)
- Advanced Guard Implementation

### Topics
- Decorators (Beginner)
- Dependency Injection (Intermediate)
- Guards and Pipes (Advanced)

Data is stored in memory and resets on application restart.

---

## 🧑‍💻 Development Tips

### Add New Endpoint
1. Create a controller method with appropriate decorator
2. Call the service method
3. Use guards if access control needed
4. Add tests

### Create Custom Guard
```typescript
@Injectable()
export class CustomGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    // Your logic here
    return true;
  }
}
```

### Create Custom Pipe
```typescript
@Injectable()
export class CustomPipe implements PipeTransform {
  transform(value: any) {
    // Transform or validate value
    return value;
  }
}
```

---

## 📖 Resources

- [NestJS Documentation](https://docs.nestjs.com)
- [NestJS Discord Community](https://discord.gg/G7Qnnhy)
- [Official NestJS Courses](https://courses.nestjs.com/)

---

## 📄 License

This project is MIT licensed.
