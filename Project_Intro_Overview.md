# Project Introduction: E-commerce Microservices Platform

## 1. Project Idea & Vision
Our project is a modern, fully functional E-commerce platform designed to provide a seamless online shopping experience. It allows customers to browse a catalog of products, manage their shopping carts, and securely complete purchases. Simultaneously, it provides administrators and employees with the necessary tools to manage the product inventory and track customer orders.

Instead of building a traditional monolithic application, we engineered this platform using a **Microservices Architecture**. This approach breaks down the application into smaller, independent services that communicate with each other over a network. This ensures high availability, fault tolerance, and independent scalability for each component.

---

## 2. Technical Stack
To achieve this robust architecture, we utilized a modern tech stack:
* **Frontend:** Next.js (React) for a highly responsive, SEO-friendly, single-page user interface.
* **Backend:** Spring Boot (Java) to build powerful, secure, and independent microservices.
* **Database:** MongoDB (NoSQL) to provide flexible, document-based storage isolated per microservice.
* **DevOps / Deployment:** Docker & Docker Compose to containerize the application, ensuring consistency across different development and production environments.

---

## 3. Core Microservices & Components
The backend infrastructure is composed of five specialized services working together harmoniously:

### 1. Service Registry (Eureka Server)
* **What it does:** Acts as a dynamic "phonebook" for our network.
* **Role:** Every time a microservice starts, it registers its address with Eureka. This allows services to discover and communicate with each other dynamically without hardcoding IP addresses.

### 2. API Gateway
* **What it does:** Serves as the single entry point for the entire backend system.
* **Role:** The Next.js frontend only talks to the API Gateway. The Gateway then securely routes the requests to the appropriate microservice (e.g., routing `/api/products` to the Product Service).

### 3. Authentication Service (Auth Service)
* **What it does:** Handles user security, registration, and login.
* **Role:** It issues secure JSON Web Tokens (JWT) upon successful login. Other services use these tokens (via AOP Filters) to verify user identity and permissions (Admin vs. Customer) before granting access to protected data.

### 4. Product Service
* **What it does:** Manages the entire product catalog.
* **Role:** Handles creating, updating, retrieving, and deleting product information. It also manages stock levels, which are checked and updated during the checkout process.

### 5. Order Service
* **What it does:** Manages the checkout process and order lifecycle.
* **Role:** It receives checkout requests, communicates with the Product Service to verify stock availability, deducts the purchased quantities, and finally generates the customer's order.
