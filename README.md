# ShopSphere – E-commerce Backend Platform

A modular, scalable e-commerce backend built with **Node.js, Express.js, MongoDB, and Mongoose**.

ShopSphere is a long-term backend engineering project focused on understanding and implementing real-world e-commerce functionality using clean architecture, REST API design, database modeling, authentication, authorization, and production-oriented development practices.

The goal is not just to build an e-commerce API, but to understand how a maintainable backend system is designed, developed, tested, and deployed.

---

## Project Overview

ShopSphere follows a **Modular Monolith architecture** with MVC and Service Layer patterns.

The application is organized into independent business modules, making it easier to maintain, test, extend, and scale the codebase.

### Core Technologies

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Express.js 5 | Backend web framework |
| MongoDB | NoSQL database |
| Mongoose | MongoDB object modeling |
| JWT | Token-based authentication |
| Joi | Request validation |
| MessageCentral | Mobile OTP verification |
| bcrypt | Password hashing, where required |
| Cookie Parser | HTTP cookie handling |
| Helmet | HTTP security headers |
| Morgan | HTTP request logging |
| dotenv | Environment configuration |

---

## Architecture

ShopSphere uses a modular structure with separation of responsibilities.

```text
Client
  |
  v
Express Application
  |
  v
Routes
  |
  v
Middlewares
  |
  v
Controllers
  |
  v
Services
  |
  v
Models
  |
  v
MongoDB
```

### Architectural Responsibilities

| Layer | Responsibility |
|---|---|
| Routes | Define API endpoints |
| Middlewares | Authentication, authorization and validation |
| Controllers | Handle HTTP requests and responses |
| Services | Implement business logic |
| Models | Define database schemas and relationships |
| Config | Manage application configuration |
| Utils | Shared utility functions |

---

## Project Structure

```text
ShopSphere-E-commerce-Backend-Platform/
│
├── src/
│   │
│   ├── config/
│   │   ├── database.js
│   │   ├── jwt.js
│   │   └── cookie.js
│   │
│   ├── middlewares/
│   │   ├── auth.middleware.js
│   │   ├── authorizeRoles.middleware.js
│   │   ├── error.middleware.js
│   │   ├── notFound.middleware.js
│   │   ├── validate.middleware.js
│   │   └── validateQuery.middleware.js
│   │
│   ├── modules/
│   │   ├── auth/
│   │   │   ├── auth.controller.js
│   │   │   ├── auth.service.js
│   │   │   ├── auth.routes.js
│   │   │   ├── auth.validation.js
│   │   │   ├── otpTransaction.model.js
│   │   │   └── refreshToken.model.js
│   │   │
│   │   ├── user/
│   │   │   ├── user.model.js
│   │   │   ├── user.service.js
│   │   │   ├── user.controller.js
│   │   │   ├── user.routes.js
│   │   │   └── user.validation.js
│   │   │
│   │   ├── category/
│   │   │   ├── category.model.js
│   │   │   ├── category.service.js
│   │   │   ├── category.controller.js
│   │   │   ├── category.routes.js
│   │   │   └── category.validation.js
│   │   │
│   │   ├── product/
│   │   ├── cart/
│   │   ├── wishlist/
│   │   ├── address/
│   │   ├── order/
│   │   ├── payment/
│   │   └── inventory/
│   │
│   ├── services/
│   │   └── sms/
│   │       └── messageCentral.service.js
│   │
│   ├── scripts/
│   │   └── seedAdmin.js
│   │
│   ├── utils/
│   │   ├── ApiError.js
│   │   └── asyncHandler.js
│   │
│   ├── app.js
│   └── server.js
│
├── .env
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

*Note: Some directories represent planned modules and will be populated as development progresses.*

---

## Implemented Modules

### 1. Authentication Module

Mobile number-based authentication using MessageCentral OTP verification.

**Implemented Features**

- Send OTP to mobile number.
- Verify OTP.
- Register or retrieve users.
- JWT access token generation.
- JWT refresh token generation.
- HTTP-only cookie authentication.
- Refresh token rotation.
- Refresh token reuse detection.
- Logout and refresh token revocation.
- Separate customer and admin roles.

**Authentication Flow**

```text
User
 |
 v
Send OTP
 |
 v
MessageCentral
 |
 v
Verify OTP
 |
 v
Find or Create User
 |
 v
Generate JWT Tokens
 |
 v
Set HTTP-only Cookies
 |
 v
Authenticated Session
```

### 2. User Module

**Implemented Features**

- Get authenticated user profile.
- Update user profile.
- Mobile number verification status.
- User role management.
- Account activation status.

### 3. Category Module

Category management with support for hierarchical categories.

**Implemented Features**

- Create category.
- Get all categories.
- Get category by ID.
- Update category.
- Delete category.
- Activate and deactivate categories.
- Parent-child category relationships.
- Prevent deletion when child categories exist.
- Prevent creating categories under inactive parents.
- Prevent invalid category hierarchy updates.
- Pagination.
- Search by category name.
- Filter by active status.
- Filter by parent category.
- Sorting.

---

## API Documentation

**Base URL**

```text
http://localhost:3000/api/v1
```

### Authentication APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/auth/send-otp` | Send OTP |
| POST | `/auth/verify-otp` | Verify OTP and log in |
| POST | `/auth/refresh-token` | Refresh authentication session |
| POST | `/auth/logout` | Log out and revoke refresh token |

### User APIs

| Method | Endpoint | Description |
|---|---|---|
| GET | `/users/profile` | Get user profile |
| PATCH | `/users/profile` | Update user profile |

### Category APIs

| Method | Endpoint | Description | Access |
|---|---|---|---|
| POST | `/categories` | Create category | Admin |
| GET | `/categories` | Get categories | Public |
| GET | `/categories/:id` | Get category by ID | Public |
| PATCH | `/categories/:id` | Update category | Admin |
| PATCH | `/categories/:id/status` | Activate/deactivate category | Admin |
| DELETE | `/categories/:id` | Delete category | Admin |

### Category Query Parameters

The category listing endpoint supports:

| Parameter | Example | Description |
|---|---|---|
| `page` | `page=1` | Page number |
| `limit` | `limit=10` | Results per page |
| `search` | `search=mobile` | Search by category name |
| `isActive` | `isActive=true` | Filter by status |
| `parentCategory` | `parentCategory=ID` | Filter by parent |
| `sortBy` | `sortBy=name` | Sort field |
| `order` | `order=asc` | Sort direction |

**Example**

```http
GET /api/v1/categories?page=1&limit=10&search=mobile&isActive=true&sortBy=name&order=asc
```

---

## Installation and Setup

### Prerequisites

Install the following before running the application:

- Node.js
- npm
- MongoDB Atlas account or local MongoDB installation
- Postman
- MessageCentral account for OTP functionality

### 1. Clone the repository

```bash
git clone https://github.com/rajivk5/ShopSphere-E-commerce-Backend-Platform.git
```

### 2. Navigate to the project

```bash
cd ShopSphere-E-commerce-Backend-Platform
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the project root.

```env
NODE_ENV=development
PORT=3000

MONGODB_URI=your_mongodb_connection_string

CLIENT_URL=http://localhost:5173

# JWT Configuration
ACCESS_TOKEN_SECRET=your_access_token_secret
ACCESS_TOKEN_EXPIRES_IN=30m

REFRESH_TOKEN_SECRET=your_refresh_token_secret
REFRESH_TOKEN_EXPIRES_IN=30d

# MessageCentral Configuration
MESSAGE_CENTRAL_CUSTOMER_ID=your_customer_id
MESSAGE_CENTRAL_AUTH_TOKEN=your_auth_token
MESSAGE_CENTRAL_BASE_URL=https://cpaas.messagecentral.com

# Admin Configuration
ADMIN_MOBILE_NUMBER=your_admin_mobile_number
```

Use `.env.example` as the reference for environment configuration.

**Important:** Never commit `.env` or expose API credentials, database credentials, JWT secrets, or authentication tokens.

### 5. Start the development server

```bash
npm run dev
```

### 6. Start the production server

```bash
npm start
```

The application runs at:

```text
http://localhost:3000
```

Health check:

```http
GET http://localhost:3000/api/v1/health
```

---

## Security Implementation

Current security measures include:

- HTTP-only authentication cookies.
- Separate access and refresh token secrets.
- Refresh token rotation.
- Refresh token hashing in the database.
- Role-based access control.
- Joi request validation.
- Helmet security headers.
- CORS configuration.
- Request body size limits.
- Centralized error handling.
- Admin provisioning through a controlled seed script.

Additional security hardening, automated security testing, and production session management are planned.

---

## Development Roadmap

The following modules are planned for future development.

| Module | Planned Features | Status |
|---|---|---|
| Authentication | OTP, JWT, refresh token, logout | Completed |
| User | Profile and user management | Initial implementation |
| Category | CRUD, hierarchy, filtering, pagination | Implemented |
| Product | Product CRUD, SKU, pricing, images | Planned |
| Cart | Add, remove and update cart items | Planned |
| Wishlist | Save and manage favorite products | Planned |
| Address | Manage shipping and billing addresses | Planned |
| Order | Order creation and lifecycle | Planned |
| Payment | Payment gateway and webhooks | Planned |
| Inventory | Stock management and reservations | Planned |
| Admin | Administrative operations | Planned |
| Testing | Unit, integration and API testing | Planned |
| Deployment | Cloud deployment and monitoring | Planned |

---

## Learning Objectives

ShopSphere is also a practical backend engineering learning project.

The development process focuses on understanding:

- Node.js and Express internals.
- REST API architecture.
- MVC and Service Layer patterns.
- MongoDB schema design.
- Mongoose relationships and population.
- Database indexing and query optimization.
- Authentication and authorization.
- JWT and cookie-based sessions.
- Error handling and validation.
- Asynchronous JavaScript.
- Database transactions and concurrency.
- Caching and performance optimization.
- Testing and deployment.
- Production backend security.

Each module is developed incrementally, with emphasis on understanding design decisions, implementation details, and real-world engineering trade-offs.

---

## Project Philosophy

The objective is to build a maintainable, secure, and scalable e-commerce backend while developing a deeper understanding of backend engineering.

Rather than rushing through implementation, each feature is designed, implemented, tested, reviewed, and improved before moving to the next module.

---

## Repository

GitHub:

https://github.com/rajivk5/ShopSphere-E-commerce-Backend-Platform

**Project:** ShopSphere – E-commerce Backend Platform

**Architecture:** Modular Monolith + MVC + Service Layer

**Backend:** Node.js, Express.js, MongoDB, Mongoose
