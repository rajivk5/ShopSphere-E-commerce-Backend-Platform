# ShopSphere – E-commerce Backend Platform

A scalable, modular e-commerce backend built with Node.js, Express.js, MongoDB, and Mongoose. The project focuses on REST API development, clean architecture, authentication, authorization, order management, payment integration, database design, testing, and production-ready engineering practices.

---

## 1. Project Overview

ShopSphere is a full-featured e-commerce backend platform designed to support customers, administrators, and store operations.

The project follows a **Modular Monolith architecture** with MVC and Service Layer patterns.

The goal is to build a maintainable backend by applying real-world software engineering practices rather than simply implementing CRUD APIs.

### Key Objectives

- Design RESTful APIs using industry conventions.
- Implement secure authentication and role-based authorization.
- Build modular and maintainable application architecture.
- Design efficient MongoDB schemas and relationships.
- Implement product, cart, order, and payment workflows.
- Handle inventory and transactional consistency.
- Write unit, integration, and end-to-end tests.
- Apply security, performance, and scalability best practices.
- Prepare the application for production deployment.

---

## 2. Technology Stack

| Category | Technology |
|---|---|
| Runtime | Node.js |
| Backend Framework | Express.js |
| Database | MongoDB |
| ODM | Mongoose |
| Authentication | JWT |
| Password Hashing | bcrypt |
| Validation | Zod |
| Image Storage | Cloudinary |
| Caching | Redis |
| Payment Gateway | Razorpay |
| API Documentation | Swagger / OpenAPI |
| Testing | Jest / Supertest |
| Containerization | Docker |
| CI/CD | GitHub Actions |

Technologies will be introduced progressively as the project develops.

---

## 3. Architecture

### Architectural Approach

**Modular Monolith + MVC + Service Layer**

ShopSphere will initially run as one deployable application while maintaining independent business modules.

This approach provides:

- Clear separation of responsibilities.
- Easier development and debugging.
- Independent module organization.
- Simpler deployment and infrastructure.
- A practical foundation for future scaling.

### Request Lifecycle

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
(Authentication, Validation, Authorization)
  |
  v
Controller
  |
  v
Service Layer
(Business Logic)
  |
  v
Model / Data Access
  |
  v
MongoDB
```

### Layer Responsibilities

| Layer | Responsibility |
|---|---|
| Routes | Define API endpoints and HTTP methods |
| Middleware | Authentication, authorization, validation |
| Controller | Handle HTTP requests and responses |
| Service | Implement business logic |
| Model | Define database schemas and relationships |
| Utils | Shared helper functions |
| Config | Application and infrastructure configuration |

Controllers should remain thin. Business logic belongs in services.

---

## 4. Project Structure

The application will follow a feature-based modular structure.

```text
shopsphere/
│
├── src/
│   │
│   ├── config/
│   │   ├── database.js
│   │   ├── environment.js
│   │   └── cloudinary.js
│   │
│   ├── database/
│   │   └── indexes.js
│   │
│   ├── modules/
│   │   ├── auth/
│   │   │   ├── auth.routes.js
│   │   │   ├── auth.controller.js
│   │   │   ├── auth.service.js
│   │   │   └── auth.validator.js
│   │   │
│   │   ├── users/
│   │   ├── categories/
│   │   ├── products/
│   │   ├── cart/
│   │   ├── wishlist/
│   │   ├── orders/
│   │   ├── payments/
│   │   ├── reviews/
│   │   ├── coupons/
│   │   ├── inventory/
│   │   └── analytics/
│   │
│   ├── middlewares/
│   │   ├── auth.middleware.js
│   │   ├── error.middleware.js
│   │   ├── validate.middleware.js
│   │   └── notFound.middleware.js
│   │
│   ├── integrations/
│   │   ├── payment/
│   │   └── storage/
│   │
│   ├── jobs/
│   ├── events/
│   │
│   ├── utils/
│   │   ├── ApiError.js
│   │   ├── ApiResponse.js
│   │   └── asyncHandler.js
│   │
│   ├── constants/
│   │
│   ├── app.js
│   └── server.js
│
├── tests/
│   ├── unit/
│   ├── integration/
│   └── e2e/
│
├── docs/
│   ├── requirements/
│   ├── architecture/
│   ├── database/
│   ├── api/
│   ├── adr/
│   └── runbooks/
│
├── scripts/
├── postman/
│
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
├── Dockerfile
└── README.md
```

Each business module will own its routes, controllers, services, models, and validators.

---

## 5. API Standards

### Base URL

```text
http://localhost:3000/api/v1
```

### HTTP Methods

| Method | Purpose |
|---|---|
| GET | Retrieve resources |
| POST | Create resources or execute actions |
| PUT | Replace an existing resource |
| PATCH | Partially update a resource |
| DELETE | Delete a resource |

### HTTP Status Codes

| Status | Description |
|---|---|
| 200 | OK |
| 201 | Created |
| 204 | No Content |
| 400 | Bad Request |
| 401 | Unauthorized |
| 403 | Forbidden |
| 404 | Not Found |
| 409 | Conflict |
| 422 | Validation Error |
| 429 | Too Many Requests |
| 500 | Internal Server Error |

### Standard Success Response

```json
{
  "success": true,
  "message": "Operation successful",
  "data": {}
}
```

### Standard Error Response

```json
{
  "success": false,
  "message": "Resource not found",
  "statusCode": 404
}
```

---

## 6. Application Modules and API Endpoints

All endpoints are relative to `/api/v1`.

### 6.1 Authentication

| Method | Endpoint | Description | Access |
|---|---|---|---|
| POST | `/auth/register` | Register a new user | Public |
| POST | `/auth/login` | Authenticate user | Public |
| POST | `/auth/logout` | Logout user | Authenticated |
| POST | `/auth/refresh` | Refresh access token | Refresh token |
| GET | `/auth/me` | Get authenticated user | Authenticated |
| POST | `/auth/forgot-password` | Request password reset | Public |
| POST | `/auth/reset-password` | Reset password | Public |
| PATCH | `/auth/change-password` | Change password | Authenticated |

**Concepts to implement:**
- Password hashing with bcrypt.
- JWT access and refresh tokens.
- HTTP-only cookies.
- Token expiration and rotation.
- Authentication middleware.
- Secure password reset.
- Session and token invalidation.

### 6.2 Users

| Method | Endpoint | Description | Access |
|---|---|---|---|
| GET | `/users/me` | Get own profile | User |
| PATCH | `/users/me` | Update own profile | User |
| GET | `/users/me/addresses` | Get saved addresses | User |
| POST | `/users/me/addresses` | Add an address | User |
| PATCH | `/users/me/addresses/:id` | Update an address | User |
| DELETE | `/users/me/addresses/:id` | Delete an address | User |
| GET | `/users` | List users | Admin |
| GET | `/users/:id` | Get user details | Admin |
| PATCH | `/users/:id/status` | Update user status | Admin |

### 6.3 Categories

| Method | Endpoint | Description | Access |
|---|---|---|---|
| GET | `/categories` | List categories | Public |
| GET | `/categories/:id` | Get category details | Public |
| POST | `/categories` | Create category | Admin |
| PATCH | `/categories/:id` | Update category | Admin |
| DELETE | `/categories/:id` | Delete category | Admin |

**Concepts to implement:**
- MongoDB schema design.
- Unique category slugs.
- Parent-child category relationships.
- Product-category relationships.
- Safe category deletion.

### 6.4 Products

| Method | Endpoint | Description | Access |
|---|---|---|---|
| GET | `/products` | List products | Public |
| GET | `/products/:id` | Get product details | Public |
| POST | `/products` | Create product | Admin |
| PATCH | `/products/:id` | Update product | Admin |
| DELETE | `/products/:id` | Delete product | Admin |
| POST | `/products/:id/images` | Upload product images | Admin |
| DELETE | `/products/:id/images/:imageId` | Delete product image | Admin |

**Query parameters:**

```text
GET /products?page=1&limit=10
GET /products?search=laptop
GET /products?category=electronics
GET /products?minPrice=1000&maxPrice=50000
GET /products?sortBy=price&order=asc
GET /products?inStock=true
```

**Concepts to implement:**
- Pagination.
- Filtering and sorting.
- Search functionality.
- MongoDB indexing.
- Image uploads.
- Product variants.
- Stock availability.

### 6.5 Cart

| Method | Endpoint | Description | Access |
|---|---|---|---|
| GET | `/cart` | Get current cart | User |
| POST | `/cart/items` | Add product to cart | User |
| PATCH | `/cart/items/:itemId` | Update item quantity | User |
| DELETE | `/cart/items/:itemId` | Remove cart item | User |
| DELETE | `/cart` | Clear cart | User |

**Concepts to implement:**
- User-cart relationship.
- Duplicate product prevention.
- Quantity validation.
- Stock availability checks.
- Server-side price calculation.
- Cart persistence.

Product prices must always be calculated using trusted database values, not client-submitted prices.

### 6.6 Wishlist

| Method | Endpoint | Description | Access |
|---|---|---|---|
| GET | `/wishlist` | Get wishlist | User |
| POST | `/wishlist/items` | Add product to wishlist | User |
| DELETE | `/wishlist/items/:productId` | Remove product | User |

### 6.7 Orders

| Method | Endpoint | Description | Access |
|---|---|---|---|
| POST | `/orders` | Create order | User |
| GET | `/orders` | Get own orders | User |
| GET | `/orders/:id` | Get order details | Owner/Admin |
| PATCH | `/orders/:id/cancel` | Cancel order | Owner/Admin |
| GET | `/admin/orders` | List all orders | Admin |
| PATCH | `/admin/orders/:id/status` | Update order status | Admin |

**Order statuses:**

```text
Pending
Confirmed
Processing
Shipped
Delivered
Cancelled
```

**Concepts to implement:**
- Checkout workflow.
- Cart validation.
- Price snapshots.
- Address snapshots.
- Inventory reservation.
- MongoDB transactions.
- Order ownership.
- Order state transitions.
- Cancellation rules.

### 6.8 Payments

| Method | Endpoint | Description | Access |
|---|---|---|---|
| POST | `/payments` | Initiate payment | User |
| POST | `/payments/verify` | Verify payment | User |
| POST | `/payments/webhook` | Receive payment events | Payment Gateway |
| GET | `/payments/:id` | Get payment details | Owner/Admin |

**Concepts to implement:**
- Razorpay integration.
- Payment signature verification.
- Webhook signature verification.
- Idempotency.
- Payment status management.
- Failed payment handling.
- Order-payment synchronization.

Payment success must never be trusted solely from the frontend. Verify it through the payment gateway.

### 6.9 Reviews and Ratings

| Method | Endpoint | Description | Access |
|---|---|---|---|
| GET | `/products/:id/reviews` | Get product reviews | Public |
| POST | `/products/:id/reviews` | Create review | User |
| PATCH | `/reviews/:id` | Update review | Owner |
| DELETE | `/reviews/:id` | Delete review | Owner/Admin |

**Concepts to implement:**
- Review ownership.
- Rating validation.
- Duplicate review prevention.
- Verified purchase checks.
- Average rating aggregation.

### 6.10 Coupons and Discounts

| Method | Endpoint | Description | Access |
|---|---|---|---|
| GET | `/coupons` | List coupons | Admin |
| POST | `/coupons` | Create coupon | Admin |
| POST | `/coupons/validate` | Validate coupon | User |
| PATCH | `/coupons/:id` | Update coupon | Admin |
| DELETE | `/coupons/:id` | Delete coupon | Admin |

**Concepts to implement:**
- Percentage discounts.
- Fixed discounts.
- Expiration dates.
- Minimum order amount.
- Usage limits.
- Per-user usage limits.

### 6.11 Inventory Management

| Method | Endpoint | Description | Access |
|---|---|---|---|
| GET | `/inventory` | List inventory | Admin |
| GET | `/inventory/:productId` | Get product inventory | Admin |
| PATCH | `/inventory/:productId` | Update stock | Admin |
| GET | `/inventory/logs` | Get inventory history | Admin |

**Concepts to implement:**
- Atomic stock updates.
- Stock reservation.
- Inventory logs.
- Concurrent purchase handling.
- Low-stock alerts.
- Inventory consistency.

### 6.12 Admin Analytics

| Method | Endpoint | Description | Access |
|---|---|---|---|
| GET | `/admin/dashboard` | Dashboard summary | Admin |
| GET | `/admin/reports/sales` | Sales report | Admin |
| GET | `/admin/reports/revenue` | Revenue report | Admin |
| GET | `/admin/reports/orders` | Order report | Admin |
| GET | `/admin/reports/customers` | Customer report | Admin |
| GET | `/admin/reports/products` | Product report | Admin |

**Concepts to implement:**
- MongoDB aggregation pipeline.
- `$match`, `$group`, `$lookup`.
- `$sort` and `$project`.
- Date-range filtering.
- Sales and revenue calculations.

---

## 7. Development Roadmap

Development will follow a milestone-based approach. Each milestone should be completed, tested, and reviewed before moving to the next.

| Phase | Module | Main Deliverables |
|---|---|---|
| 01 | Project Foundation | Express setup, MongoDB connection, middleware, error handling |
| 02 | Authentication | Registration, login, JWT, password hashing |
| 03 | Authorization | Authentication middleware, roles, permissions |
| 04 | User Management | Profiles and address management |
| 05 | Categories | Category CRUD and relationships |
| 06 | Products | Product CRUD, filtering, pagination, search |
| 07 | Cart | Cart operations and price validation |
| 08 | Wishlist | Wishlist management |
| 09 | Orders | Checkout and order lifecycle |
| 10 | Inventory | Stock management and reservation |
| 11 | Payments | Razorpay integration and webhooks |
| 12 | Coupons | Discount and coupon validation |
| 13 | Reviews | Ratings and reviews |
| 14 | Analytics | Admin reports and dashboard |
| 15 | Testing | Unit, integration, and E2E tests |
| 16 | Optimization | Redis, indexes, rate limiting |
| 17 | Deployment | Docker, CI/CD, deployment, monitoring |

---

## 8. Engineering Standards

The project will follow these development standards.

### Code Quality

- Keep controllers thin.
- Put business logic in service files.
- Use reusable middleware.
- Avoid duplicated code.
- Use meaningful variable and function names.
- Keep modules independent.
- Handle asynchronous errors consistently.
- Use environment variables for configuration.

### Database Standards

- Design schemas before implementation.
- Add indexes based on query patterns.
- Use references where appropriate.
- Avoid unnecessary database queries.
- Validate relationships.
- Use transactions for operations requiring atomic consistency.
- Never trust sensitive client-submitted values.

### API Standards

- Follow REST conventions.
- Use consistent response structures.
- Validate request bodies and query parameters.
- Return appropriate HTTP status codes.
- Implement pagination for collection endpoints.
- Document APIs using OpenAPI.

### Security Standards

- Hash passwords using bcrypt.
- Use short-lived access tokens.
- Secure refresh-token handling.
- Use HTTP-only cookies where appropriate.
- Validate and sanitize inputs.
- Implement role-based access control.
- Add rate limiting.
- Protect against NoSQL injection.
- Configure CORS carefully.
- Never expose secrets in source code or logs.

---

## 9. Testing Strategy

Testing will be introduced throughout development, not only at the end.

| Testing Type | Purpose |
|---|---|
| Unit Testing | Test individual functions and services |
| Integration Testing | Test interactions between modules and database |
| End-to-End Testing | Test complete API workflows |
| Security Testing | Validate authentication and authorization |
| Performance Testing | Identify bottlenecks under load |

### Important Test Scenarios

- Invalid registration data.
- Duplicate email registration.
- Incorrect login credentials.
- Expired access token.
- Unauthorized admin access.
- Product not found.
- Insufficient inventory.
- Invalid coupon.
- Duplicate payment webhook.
- Failed payment.
- Concurrent order creation.
- Unauthorized order cancellation.

---

## 10. Environment Configuration

Create a `.env` file locally.

Example `.env.example`:

```env
NODE_ENV=development
PORT=3000

MONGODB_URI=

JWT_ACCESS_SECRET=
JWT_REFRESH_SECRET=

ACCESS_TOKEN_EXPIRY=15m
REFRESH_TOKEN_EXPIRY=7d

CLIENT_URL=

CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=

RAZORPAY_KEY_ID=
RAZORPAY_KEY_SECRET=

REDIS_URL=
```

Never commit the actual `.env` file or credentials to GitHub.

---

## 11. Git Workflow

Use a structured branching strategy.

| Branch | Purpose |
|---|---|
| `main` | Stable production-ready code |
| `develop` | Integration branch |
| `feature/*` | New functionality |
| `fix/*` | Bug fixes |
| `refactor/*` | Code improvements |

### Commit Convention

```text
feat: add user registration
fix: handle invalid login credentials
refactor: separate order business logic
test: add product service tests
docs: update API documentation
chore: configure development environment
```

### Development Workflow

1. Create a feature branch.
2. Implement the functionality.
3. Write relevant tests.
4. Review code and edge cases.
5. Update documentation.
6. Merge into `develop`.
7. Merge stable releases into `main`.

---

## 12. Technical Documentation

Maintain separate documentation for important engineering decisions.

| Document | Location | Purpose |
|---|---|---|
| Product Requirements | `docs/requirements/PRD.md` | Define features and requirements |
| High-Level Design | `docs/architecture/HLD.md` | Define overall architecture |
| Low-Level Design | `docs/architecture/LLD.md` | Define module-level design |
| Database Design | `docs/database/ERD.md` | Define collections and relationships |
| API Documentation | `docs/api/openapi.yaml` | Document API contracts |
| Architecture Decisions | `docs/adr/` | Record technical decisions |
| Test Plan | `docs/TEST_PLAN.md` | Define testing strategy |
| Deployment Guide | `docs/runbooks/DEPLOYMENT.md` | Document deployment procedures |

---

## 13. Definition of Done

A feature is considered complete only when:

- [ ] Requirements are understood.
- [ ] API contract is documented.
- [ ] Database design is reviewed.
- [ ] Business logic is implemented.
- [ ] Input validation is implemented.
- [ ] Authentication and authorization are verified.
- [ ] Error handling is implemented.
- [ ] Unit tests are written.
- [ ] Integration tests are written where applicable.
- [ ] Edge cases are covered.
- [ ] API documentation is updated.
- [ ] Code review is completed.

---

## 14. Project Progress

Update this section as development progresses.

| Phase | Module | Status |
|---|---|---|
| 01 | Project Foundation | Not Started |
| 02 | Authentication | Not Started |
| 03 | Authorization | Not Started |
| 04 | User Management | Not Started |
| 05 | Categories | Not Started |
| 06 | Products | Not Started |
| 07 | Cart | Not Started |
| 08 | Wishlist | Not Started |
| 09 | Orders | Not Started |
| 10 | Inventory | Not Started |
| 11 | Payments | Not Started |
| 12 | Coupons | Not Started |
| 13 | Reviews | Not Started |
| 14 | Analytics | Not Started |
| 15 | Testing | Not Started |
| 16 | Optimization | Not Started |
| 17 | Deployment | Not Started |

---

## 15. Learning Outcomes

By completing ShopSphere, the project will demonstrate practical knowledge of:

- Node.js and Express.js backend development.
- MVC and Service Layer architecture.
- Modular Monolith architecture.
- REST API design.
- Authentication and authorization.
- JWT and secure cookie handling.
- MongoDB schema design and indexing.
- Mongoose relationships and aggregation.
- E-commerce checkout workflows.
- Payment gateway integration.
- Inventory consistency and concurrency.
- API testing and debugging.
- Redis caching.
- Docker and CI/CD.
- Production deployment and monitoring.

---

## 16. Project Repository

GitHub: https://github.com/rajivk5/ShopSphere-E-commerce-Backend-Platform

---

## 17. Development Philosophy

ShopSphere is being developed as an engineering project, not just an API implementation exercise.

Every major feature should follow this workflow:

```text
Understand Requirements
        |
        v
Design Architecture
        |
        v
Design Database
        |
        v
Define API Contracts
        |
        v
Implement Business Logic
        |
        v
Write Tests
        |
        v
Review and Refactor
        |
        v
Update Documentation
        |
        v
Complete Feature
```

The primary objective is to understand why a particular engineering decision is made, what alternatives exist, and what trade-offs are involved.

**Build it step by step. Design before implementation. Test before completion. Document important decisions.**