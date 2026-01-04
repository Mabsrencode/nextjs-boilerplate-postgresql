# Next.js Boilerplate with PostgreSQL, TanStack Query & BetterAuth

A production-ready, scalable Next.js boilerplate with PostgreSQL database, TanStack Query for data fetching, and BetterAuth for authentication.

## Features

- ⚡ **Next.js 15** with App Router
- 🗄️ **PostgreSQL** with Prisma ORM
- 🔐 **BetterAuth** for authentication (email/password + social providers ready)
- 📊 **TanStack Query** for server state management
- 🎨 **Tailwind CSS** for styling
- 📝 **TypeScript** for type safety
- 🔒 **Zod** for validation
- 📁 Scalable folder structure

## Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── api/               # API routes
│   │   ├── auth/          # BetterAuth API handler
│   │   └── health/        # Health check endpoint
│   ├── auth/              # Auth pages (sign-in, sign-up)
│   ├── dashboard/         # Protected dashboard
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── components/            # Shared components
│   ├── common/            # Common components (loading, error)
│   └── ui/                # UI primitives (button, input, card)
├── features/              # Feature-based modules
│   └── auth/              # Auth feature
│       ├── components/    # Auth-specific components
│       └── hooks/         # Auth-specific hooks
├── lib/                   # Core utilities and configurations
│   ├── api/               # API utilities
│   ├── auth/              # BetterAuth configuration
│   ├── db/                # Database (Prisma) configuration
│   ├── query/             # TanStack Query configuration
│   ├── utils/             # Utility functions
│   ├── validations/       # Zod schemas
│   └── env.ts             # Environment validation
├── types/                 # TypeScript type definitions
└── middleware.ts          # Next.js middleware (auth protection)

prisma/
├── schema.prisma          # Prisma schema
└── seed.ts                # Database seed script
```

## Getting Started

### Prerequisites

- Node.js 18+
- PostgreSQL database
- npm, yarn, or pnpm

### Installation

1. **Clone the repository**

```bash
git clone <repository-url>
cd nextjs-boilerplate-postgresql
```

2. **Install dependencies**

```bash
npm install
```

3. **Set up environment variables**

```bash
cp .env.example .env
```

Update the `.env` file with your configuration:

```env
DATABASE_URL="postgresql://user:password@localhost:5432/mydb?schema=public"
BETTER_AUTH_SECRET="your-secret-key-min-32-characters-long"
BETTER_AUTH_URL="http://localhost:3000"
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

4. **Set up the database**

```bash
# Generate Prisma client
npm run db:generate

# Push schema to database (development)
npm run db:push

# Or run migrations (production)
npm run db:migrate
```

5. **Start the development server**

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see your application.

## Scripts

| Script              | Description                           |
| ------------------- | ------------------------------------- |
| `npm run dev`       | Start development server              |
| `npm run build`     | Build for production                  |
| `npm run start`     | Start production server               |
| `npm run lint`      | Run ESLint                            |
| `npm run db:generate` | Generate Prisma client              |
| `npm run db:push`   | Push schema to database               |
| `npm run db:migrate`| Run database migrations               |
| `npm run db:studio` | Open Prisma Studio                    |
| `npm run db:seed`   | Seed the database                     |

## Adding New Features

### 1. Add a new feature module

Create a new folder under `src/features/`:

```
src/features/posts/
├── components/
│   ├── post-list.tsx
│   └── index.ts
├── hooks/
│   ├── use-posts.ts
│   └── index.ts
├── api/
│   └── posts.ts
└── index.ts
```

### 2. Add query keys

Update `src/lib/query/keys.ts`:

```typescript
export const queryKeys = {
  // ... existing keys
  posts: {
    all: ["posts"] as const,
    lists: () => [...queryKeys.posts.all, "list"] as const,
    list: (filters?: Record<string, unknown>) =>
      [...queryKeys.posts.lists(), filters] as const,
    details: () => [...queryKeys.posts.all, "detail"] as const,
    detail: (id: string) => [...queryKeys.posts.details(), id] as const,
  },
};
```

### 3. Add database models

Update `prisma/schema.prisma` and run migrations:

```prisma
model Post {
  id        String   @id @default(cuid())
  title     String
  content   String?
  authorId  String
  author    User     @relation(fields: [authorId], references: [id])
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  @@map("posts")
}
```

```bash
npm run db:migrate
```

## Authentication

### Email/Password Auth

Already configured and ready to use. Users can sign up and sign in with email/password.

### Adding Social Providers

Update `src/lib/auth/index.ts`:

```typescript
export const auth = betterAuth({
  // ... existing config
  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    },
    github: {
      clientId: process.env.GITHUB_CLIENT_ID!,
      clientSecret: process.env.GITHUB_CLIENT_SECRET!,
    },
  },
});
```

### Protecting Routes

Routes can be protected in two ways:

1. **Server-side (recommended)**: Use `getCurrentUser()` or `requireAuth()` in server components
2. **Middleware**: Add routes to the `protectedRoutes` array in `src/middleware.ts`

## Best Practices

### Database

- Use Prisma's connection pooling for serverless environments
- Index frequently queried columns
- Use database transactions for related operations
- Keep your schema normalized

### API Routes

- Use the `handleApiError` utility for consistent error handling
- Validate input with Zod schemas
- Use the `successResponse` and `errorResponse` helpers

### TanStack Query

- Use query key factories for consistency
- Configure appropriate stale times
- Use optimistic updates for better UX

## Deployment

### Vercel

1. Push your code to GitHub
2. Import the project in Vercel
3. Add environment variables
4. Deploy!

### Other Platforms

Make sure to:
1. Set all environment variables
2. Run `npm run db:migrate:prod` for database migrations
3. Build with `npm run build`
4. Start with `npm run start`

## License

MIT
