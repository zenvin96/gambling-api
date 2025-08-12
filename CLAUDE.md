# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a gambling platform API that implements a dice betting game with a provably fair system. The project is built with Node.js/Express and PostgreSQL, following an MVC architecture pattern with service layers.

**Important**: This is an educational/proof-of-concept project and is not intended for production use with real money.

## Common Development Commands

### Initial Setup
```bash
# Start PostgreSQL container
docker-compose up -d

# Install dependencies
npm install

# Run database migrations
npm run migrate

# Initialize server seed (required for provably fair system)
npm run init:server-seed
```

### Development
```bash
# Run development server with hot reload
npm run dev

# Run tests
npm test

# Undo last migration
npm run migrate:undo

# Undo all migrations
npm run migrate:undo:all
```

### Production
```bash
# Start production server
npm start
```

## Architecture Overview

The codebase follows an MVC pattern with these key components:

### Core Services
- **Provably Fair Service** (`src/services/provably.fair.service.js`): Implements cryptographically secure dice roll generation using HMAC-SHA512 with server seed, client seed, and nonce.
- **Authentication**: JWT-based authentication with bcrypt password hashing.
- **Transaction Handling**: Atomic transaction management for wallet operations.

### API Structure
- `/api/auth` - User registration and login
- `/api/users` - User profile and wallet management
- `/api/dice` - Dice game endpoints (place bets, get history)
- `/api/transactions` - Transaction history
- `/api/bets` - Betting operations

### Database Schema
Key entities managed by Sequelize ORM:
- **Users**: Account info, balance, client/server seeds
- **ServerSeeds**: Active/inactive server seeds with hash
- **DiceBets**: Individual bet records with roll results
- **Transactions**: Financial transaction history
- **Games**: Game session tracking

### Provably Fair Implementation
The system uses:
- Server seed (secret) and server seed hash (public)
- Client seed (user-provided)
- Nonce (incrementing counter)
- Roll calculation: HMAC-SHA512(serverSeed, `${clientSeed}-${nonce}`)

## Key Development Considerations

1. **Database Transactions**: Always use Sequelize transactions for operations involving user balance to ensure atomicity.

2. **Authentication**: All game endpoints require JWT authentication via the `authenticateToken` middleware.

3. **Error Handling**: Use the centralized error handler middleware. Controllers should use try-catch and pass errors to next().

4. **Validation**: Use express-validator for input validation on all user-facing endpoints.

5. **Environment Variables**: Ensure all sensitive configuration is in .env file (database credentials, JWT secret, etc.).

## Testing Approach

Currently, the test suite needs to be implemented. When writing tests:
- Unit tests for services (especially provably fair calculations)
- Integration tests for API endpoints
- Mock database interactions for unit tests
- Use supertest for API endpoint testing

## Known TODOs

From TODO.md, priority improvements include:
- Implement comprehensive test suite
- Add Swagger/OpenAPI documentation
- Implement rate limiting
- Add seed rotation system
- Create health check endpoints

## Chinese Comments

The codebase contains Chinese comments in several files. These provide additional context about implementation details and should be preserved when making modifications.