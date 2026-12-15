# ShopSphere – E-commerce Backend Platform

> A production-oriented E-commerce REST API built with Node.js, Express.js, MongoDB, and Mongoose, following Modular Monolith architecture and MVC principles.

**Project Type:** Backend Engineering Project  
**Architecture:** Modular Monolith  
**Application Pattern:** MVC + Service Layer  
**API Style:** RESTful API  
**API Version:** v1  
**Database:** MongoDB  
**Current Status:** Planning / Phase 1

---

# 1. Project Vision

ShopSphere is an e-commerce backend platform designed to support customers, administrators, product management, shopping carts, checkout, payments, inventory, and order processing.

The objective is to build a maintainable, secure, testable, and scalable backend system using industry-oriented engineering practices.

This project is not limited to CRUD operations.

It focuses on:

- Business logic implementation.
- REST API design.
- Database modeling.
- Authentication and authorization.
- Transaction management.
- Data consistency.
- Concurrency handling.
- Error handling.
- Performance optimization.
- Automated testing.
- Deployment and monitoring.

# 2. Business Requirements

## Customer capabilities

- Register and authenticate.
- Manage profile and addresses.
- Browse and search products.
- Filter and sort products.
- Manage shopping cart.
- Manage wishlist.
- Place orders.
- Make payments.
- Track orders.
- Cancel eligible orders.
- Write product reviews.
- Apply discount coupons.

## Administrator capabilities

- Manage users.
- Manage products.
- Manage categories.
- Manage product images.
- Manage inventory.
- Manage orders.
- Update order status.
- Manage coupons.
- View business analytics.
- Generate sales reports.

# 3. Architecture Decisions

## Architecture: Modular Monolith

The application will run as one deployable Node.js application with independently organized business modules.

Microservices will not be introduced without a concrete scaling or organizational requirement.

## Application pattern: MVC with Service Layer

| Layer | Responsibility |
|---|---|
| Routes | HTTP endpoint definitions |
| Middleware | Authentication, authorization, validation |
| Controllers | HTTP request and response handling |
| Services | Business rules and use cases |
| Models | Database schemas and persistence |
| Infrastructure | Database and external integrations |

## Architecture principles

- Separation of concerns.
- Single responsibility.
- Low coupling.
- High cohesion.
- Dependency management.
- Explicit error handling.
- Consistent API contracts.
- Testable business logic.

# 4. Technology Stack

| Technology | Responsibility |
|---|---|
| Node.js | Runtime |
| Express.js | HTTP framework |
| MongoDB | Database |
| Mongoose | ODM |
| JWT | Authentication |
| bcrypt | Password hashing |
| Zod | Validation |
| Redis | Caching and coordination |
| Cloudinary | Image storage |
| Multer | File uploads |
| Razorpay | Payments |
| Jest | Unit testing |
| Supertest | Integration testing |
| Swagger | API documentation |
| Docker | Containerization |
| GitHub Actions | CI/CD |

# 5. Repository Structure

```text
shopsphere/
│
├── src/
│   ├── config/
│   │
│   ├── modules/
│   │   ├── auth/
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
│   ├── utils/
│   ├── constants/
│   ├── database/
│   ├── integrations/
│   ├── jobs/
│   ├── events/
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
│   ├── api/
│   ├── database/
│   ├── adr/
│   └── runbooks/
│
├── scripts/
├── postman/
├── .github/
├── .env.example
├── .gitignore
├── package.json
├── Dockerfile
└── README.md
```

Each business module owns its routes, controllers, services, models, and validators.

# 6. API Standards

Base URL:

```text
/api/v1
```

| Method | Usage |
|---|---|
| GET | Retrieve resources |
| POST | Create resources |
| PUT | Replace resources |
| PATCH | Partially update resources |
| DELETE | Delete resources |

## Response contract

Success:

```json
{
  "success": true,
  "message": "Operation successful",
  "data": {}
}
```

Error:

```json
{
  "success": false,
  "message": "Resource not found",
  "statusCode": 404
}
```

API requirements:

- Use resource-based URLs.
- Use correct HTTP methods.
- Use appropriate HTTP status codes.
- Implement pagination.
- Implement filtering and sorting.
- Validate request bodies and query parameters.
- Never expose sensitive information.
- Document APIs using OpenAPI.

# 7. API Endpoint Registry

All endpoints use `/api/v1`.

## 7.1 Authentication

| Method | Endpoint |
|---|---|
| POST | `/auth/register` |
| POST | `/auth/login` |
| POST | `/auth/logout` |
| POST | `/auth/refresh` |
| GET | `/auth/me` |
| POST | `/auth/forgot-password` |
| POST | `/auth/reset-password` |
| PATCH | `/auth/change-password` |

## 7.2 Users

| Method | Endpoint |
|---|---|
| GET | `/users/me` |
| PATCH | `/users/me` |
| GET | `/users/me/addresses` |
| POST | `/users/me/addresses` |
| PATCH | `/users/me/addresses/:id` |
| DELETE | `/users/me/addresses/:id` |
| GET | `/users` |
| GET | `/users/:id` |
| PATCH | `/users/:id/status` |

## 7.3 Categories

| Method | Endpoint |
|---|---|
| GET | `/categories` |
| GET | `/categories/:id` |
| POST | `/categories` |
| PATCH | `/categories/:id` |
| DELETE | `/categories/:id` |

## 7.4 Products

| Method | Endpoint |
|---|---|
| GET | `/products` |
| GET | `/products/:id` |
| POST | `/products` |
| PATCH | `/products/:id` |
| DELETE | `/products/:id` |
| POST | `/products/:id/images` |
| DELETE | `/products/:id/images/:imageId` |

Product query parameters:

```text
?page=1&limit=10
?search=laptop
?category=electronics
?minPrice=1000&maxPrice=50000
?sortBy=price&order=asc
?inStock=true
```

## 7.5 Shopping Cart

| Method | Endpoint |
|---|---|
| GET | `/cart` |
| POST | `/cart/items` |
| PATCH | `/cart/items/:itemId` |
| DELETE | `/cart/items/:itemId` |
| DELETE | `/cart` |

## 7.6 Wishlist

| Method | Endpoint |
|---|---|
| GET | `/wishlist` |
| POST | `/wishlist/items` |
| DELETE | `/wishlist/items/:productId` |

## 7.7 Orders

| Method | Endpoint |
|---|---|
| POST | `/orders` |
| GET | `/orders` |
| GET | `/orders/:id` |
| PATCH | `/orders/:id/cancel` |
| GET | `/admin/orders` |
| PATCH | `/admin/orders/:id/status` |

## 7.8 Payments

| Method | Endpoint |
|---|---|
| POST | `/payments` |
| POST | `/payments/verify` |
| POST | `/payments/webhook` |
| GET | `/payments/:id` |

## 7.9 Reviews

| Method | Endpoint |
|---|---|
| GET | `/products/:id/reviews` |
| POST | `/products/:id/reviews` |
| PATCH | `/reviews/:id` |
| DELETE | `/reviews/:id` |

## 7.10 Coupons

| Method | Endpoint |
|---|---|
| GET | `/coupons` |
| POST | `/coupons` |
| POST | `/coupons/validate` |
| PATCH | `/coupons/:id` |
| DELETE | `/coupons/:id` |

## 7.11 Inventory

| Method | Endpoint |
|---|---|
| GET | `/inventory` |
| GET | `/inventory/:productId` |
| PATCH | `/inventory/:productId` |
| GET | `/inventory/logs` |

## 7.12 Analytics

| Method | Endpoint |
|---|---|
| GET | `/admin/dashboard` |
| GET | `/admin/reports/sales` |
| GET | `/admin/reports/revenue` |
| GET | `/admin/reports/orders` |
| GET | `/admin/reports/customers` |
| GET | `/admin/reports/products` |

# 8. Engineering Milestones

## Milestone 1 – Foundation

- [ ] Project initialization.
- [ ] Express configuration.
- [ ] Database connection.
- [ ] Environment management.
- [ ] Modular architecture.
- [ ] Centralized error handling.
- [ ] Logging.
- [ ] Health-check endpoint.

**Exit criteria:** Application starts reliably and connects to MongoDB.

## Milestone 2 – Identity and Access Management

- [ ] User schema.
- [ ] Registration.
- [ ] Login.
- [ ] Password hashing.
- [ ] Access token.
- [ ] Refresh token.
- [ ] Logout.
- [ ] Role-based authorization.
- [ ] User management.

**Exit criteria:** Authentication and permissions work correctly, including negative test cases.

## Milestone 3 – Product Catalog

- [ ] Category schema.
- [ ] Category CRUD.
- [ ] Product schema.
- [ ] Product CRUD.
- [ ] Search and filtering.
- [ ] Pagination.
- [ ] Sorting.
- [ ] Indexing.
- [ ] Image management.

**Exit criteria:** Customers can browse products and administrators can manage the catalog.

## Milestone 4 – Shopping Experience

- [ ] Cart.
- [ ] Cart quantity management.
- [ ] Price calculation.
- [ ] Wishlist.
- [ ] Coupon validation.

**Exit criteria:** Customer shopping workflows work with server-side validation.

## Milestone 5 – Order Processing

- [ ] Order schema.
- [ ] Checkout.
- [ ] Order snapshots.
- [ ] Order status workflow.
- [ ] Cancellation.
- [ ] Inventory reservation.
- [ ] Transaction management.

**Exit criteria:** Orders maintain correct totals and stock consistency.

## Milestone 6 – Payment Processing

- [ ] Payment schema.
- [ ] Razorpay integration.
- [ ] Payment verification.
- [ ] Webhooks.
- [ ] Idempotency.
- [ ] Failure handling.

**Exit criteria:** Payment and order states remain consistent even after retries or webhook failures.

## Milestone 7 – Customer Experience

- [ ] Reviews.
- [ ] Ratings.
- [ ] Purchase verification.
- [ ] Product feedback.
- [ ] Order history.

**Exit criteria:** Review and rating rules are enforced.

## Milestone 8 – Administration and Analytics

- [ ] Admin dashboard.
- [ ] Revenue reports.
- [ ] Sales reports.
- [ ] Inventory reports.
- [ ] Customer statistics.

**Exit criteria:** Admin reports return correct aggregated results.

## Milestone 9 – Production Engineering

- [ ] Unit testing.
- [ ] Integration testing.
- [ ] E2E testing.
- [ ] Redis.
- [ ] Rate limiting.
- [ ] Security review.
- [ ] Docker.
- [ ] CI/CD.
- [ ] Deployment.
- [ ] Monitoring.

**Exit criteria:** Application passes release checks and has operational documentation.

# 9. Engineering Documentation

Maintain these documents throughout development.

| Document | Location |
|---|---|
| Product Requirements Document | `docs/requirements/PRD.md` |
| High-Level Design | `docs/architecture/HLD.md` |
| Low-Level Design | `docs/architecture/LLD.md` |
| Database Design | `docs/database/ERD.md` |
| API Specification | `docs/api/openapi.yaml` |
| Architecture Decisions | `docs/adr/` |
| Test Strategy | `docs/TEST_PLAN.md` |
| Deployment Guide | `docs/runbooks/DEPLOYMENT.md` |

## Architecture Decision Records

Every important architecture decision should have a record containing:

- Context.
- Problem.
- Options considered.
- Decision.
- Consequences.
- Trade-offs.

Example decisions:

- Why Modular Monolith instead of Microservices?
- Why MongoDB instead of PostgreSQL?
- Why JWT with refresh tokens?
- Why store order product snapshots?
- How should inventory updates handle concurrency?

# 10. Non-Functional Requirements

Initial engineering targets:

| Area | Requirement |
|---|---|
| Security | Authentication and authorization on protected resources |
| Reliability | Prevent duplicate order creation |
| Data Integrity | Server-authoritative pricing and transactional workflows |
| Performance | Pagination and appropriate database indexes |
| Maintainability | Separation of concerns |
| Scalability | Stateless application instances |
| Observability | Structured logs and error monitoring |
| Testability | Automated testing of critical business workflows |

Performance targets will be established and verified through load testing rather than assumed.

# 11. Testing Strategy

Three primary testing levels:

### Unit Testing

Test individual services and utilities.

### Integration Testing

Test controllers, database operations, middleware, and external integration boundaries.

### End-to-End Testing

Test complete business workflows.

Important scenarios:

- Customer registration and login.
- Admin-only product creation.
- Cart quantity validation.
- Checkout with insufficient stock.
- Duplicate checkout requests.
- Payment failure.
- Duplicate webhook delivery.
- Unauthorized order access.
- Concurrent stock updates.

# 12. Git and Code Review Standards

Use feature branches.

```text
main
  |
  └── develop
        |
        ├── feature/project-foundation
        ├── feature/authentication
        ├── feature/product-catalog
        ├── feature/shopping-cart
        ├── feature/order-management
        └── feature/payment-integration
```

Commit message examples:

```text
feat: implement user registration
feat: implement product search
fix: prevent duplicate cart items
test: add order integration tests
refactor: separate product business logic
docs: document authentication endpoints
```

Before merging:

- [ ] Code follows architecture standards.
- [ ] Validation exists.
- [ ] Error handling exists.
- [ ] Tests pass.
- [ ] No credentials are committed.
- [ ] No sensitive data is logged.
- [ ] Documentation is updated.

# 13. Definition of Done

A feature is complete only when:

- [ ] Requirements are documented.
- [ ] API contract is defined.
- [ ] Database design is reviewed.
- [ ] Business rules are implemented.
- [ ] Authorization is verified.
- [ ] Error handling is implemented.
- [ ] Unit tests pass.
- [ ] Integration tests pass.
- [ ] Edge cases are tested.
- [ ] API documentation is updated.
- [ ] Code review is completed.

# 14. Project Progress

| Milestone | Status |
|---|---|
| Foundation | Not Started |
| Identity and Access | Not Started |
| Product Catalog | Not Started |
| Shopping Experience | Not Started |
| Order Processing | Not Started |
| Payment Processing | Not Started |
| Customer Experience | Not Started |
| Admin and Analytics | Not Started |
| Production Engineering | Not Started |

# 15. Current Development Status

**Current Milestone:** Milestone 1 – Foundation

**Current Task:** Project initialization.

**Next deliverable:** Project structure, Express configuration, environment management, and database connection.

---

## Project Philosophy

Build software that is understandable, maintainable, secure, testable, and reliable.

Do not implement features just to complete endpoints.

Understand the requirements, evaluate trade-offs, document decisions, implement carefully, test failure scenarios, and review the result.

**The objective is to develop senior-level engineering habits while building a complete e-commerce backend.**