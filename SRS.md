# Software Requirements Specification (SRS)
**Project:** E-commerce Microservices

---

## 1. Introduction
### 1.1 Purpose
The purpose of this system is to provide a comprehensive e-commerce platform that allows customers to browse products, add them to a shopping cart, and complete purchases. It also enables administrators and employees to manage products, track orders, and manage users. The system is based on a microservices architecture to ensure high performance and scalability.

### 1.2 Actors
| Actor | Description | Key Permissions |
|---|---|---|
| **Customer** | The end-user of the system who shops online. | Browse products, add to cart, checkout, track orders. |
| **Employee** | Responsible for managing store content. | Add/edit products, update order statuses. |
| **Admin** | The overall system administrator. | All Employee permissions + manage user accounts and roles. |

---

## 2. Functional Requirements
| ID | Requirement Name | Description |
|---|---|---|
| FR-01 | User Management (Auth) | The system must allow users to register and log in securely (JWT). |
| FR-02 | Product Browsing | The system must display a list of available products with details and images. |
| FR-03 | Cart Management | Customers must be able to add, update, or remove products from their shopping cart. |
| FR-04 | Checkout | The system must allow customers to convert their cart into a final Order. |
| FR-05 | Order Management | Administrators must be able to update the status of an order (Pending, Shipped, Delivered). |
| FR-06 | Inventory Management | The system must automatically deduct product stock upon successful checkout. |

---

## 3. Non-Functional Requirements
| ID | Requirement Type | Description |
|---|---|---|
| NFR-01 | Performance | API endpoints must respond within 500ms under normal load conditions. |
| NFR-02 | Security | Passwords must be encrypted (BCrypt), and routes secured using Spring Security & JWT. |
| NFR-03 | Availability | Use Eureka as a Service Registry to ensure service discovery and routing via API Gateway. |
| NFR-04 | Scalability | The system is split into microservices, allowing multiple instances of a service to run (via Docker) to handle increased load. |

---

## 4. Use Case Diagram & Specification

### 4.1 Use Case Diagram
```mermaid
usecaseDiagram
    actor Customer as "Customer"
    actor Employee as "Employee"
    actor Admin as "Admin"

    package "System Functions" {
        usecase UC1 as "Register & Login"
        usecase UC2 as "Browse Products"
        usecase UC3 as "Manage Cart"
        usecase UC4 as "Checkout Order"
        
        usecase UC5 as "Manage Products"
        usecase UC6 as "Manage Orders"
        usecase UC7 as "Manage Users"
    }

    Customer --> UC1
    Customer --> UC2
    Customer --> UC3
    Customer --> UC4

    Employee --> UC1
    Employee --> UC5
    Employee --> UC6

    Admin --> UC1
    Admin --> UC5
    Admin --> UC6
    Admin --> UC7
```

### 4.2 Use Case Specification

**UC4: Checkout Order**
| Element | Description |
|---|---|
| **Description** | The customer confirms the purchase of items in their cart. |
| **Actor** | Customer |
| **Pre-conditions** | The customer must be logged in and have items in the cart. |
| **Flow** | 1. Customer goes to the cart and clicks "Checkout".<br>2. Customer enters shipping details.<br>3. Customer confirms the order.<br>4. System verifies stock availability and deducts quantities.<br>5. Order is created and the cart is cleared. |
| **Post-conditions** | A new Order ID is generated, and product stock is reduced. |

---

## 5. Activity Diagram

This diagram illustrates the sequential steps of the shopping and checkout process.

```mermaid
stateDiagram-v2
    [*] --> Login
    Login --> Browse_Products : Success
    Browse_Products --> Select_Product
    Select_Product --> Add_To_Cart
    Add_To_Cart --> Review_Cart
    Review_Cart --> Confirm_Order : Click Checkout
    Confirm_Order --> Check_Stock
    Check_Stock --> Payment : Stock Available
    Check_Stock --> Review_Cart : Insufficient Stock
    Payment --> Create_Order : Payment Success
    Create_Order --> Clear_Cart
    Clear_Cart --> [*]
```

---

## 6. Sequence Diagram

This diagram shows how the microservices communicate with each other when an order is placed.

```mermaid
sequenceDiagram
    actor Customer
    participant API_Gateway
    participant Order_Service
    participant Cart_Service
    participant Product_Service
    participant Database

    Customer->>API_Gateway: POST /orders (Checkout)
    API_Gateway->>Order_Service: Forward Request
    
    Order_Service->>Cart_Service: Request User's Cart
    Cart_Service-->>Order_Service: Return Cart Items
    
    loop Verify Products
        Order_Service->>Product_Service: Check Stock Availability?
        Product_Service-->>Order_Service: Yes, Available
    end

    Order_Service->>Database: Save New Order (Status: PENDING)
    
    Order_Service->>Product_Service: Reduce Stock
    Order_Service->>Cart_Service: Clear Cart
    
    Order_Service-->>API_Gateway: Return Order Details (Order Created)
    API_Gateway-->>Customer: Notify Order Success & Tracking ID
```

---

## 7. Class Diagram

This represents the code structure and relationships within a specific service, such as the `Order Service`.

```mermaid
classDiagram
    class OrderController {
        +createOrder(orderRequest): ResponseEntity
        +getOrderById(id): ResponseEntity
    }

    class OrderService {
        +createOrder()
        +updateOrderStatus()
    }

    class OrderRepository {
        <<interface>>
        +findByUserId(userId)
    }

    class Order {
        -String id
        -String userId
        -Double totalAmount
        -OrderStatus status
        -String shippingAddress
        -LocalDateTime orderDate
    }

    class OrderItem {
        -String productId
        -String title
        -Double price
        -Integer quantity
    }

    OrderController --> OrderService : Uses
    OrderService --> OrderRepository : Uses
    OrderRepository --> Order : Manages
    Order "1" *-- "many" OrderItem : Contains
```

---

## 8. Entity Relationship Diagram (ERD) & Data Dictionary

Since the system uses MongoDB, the "tables" below represent Collections/Documents.

### 8.1 Entity Relationship Diagram (ERD)
```mermaid
erDiagram
    USERS ||--o{ ORDERS : "has (userId)"
    USERS ||--|| CARTS : "has (userId)"
    CARTS ||--o{ CART_ITEMS : "contains"
    PRODUCTS ||--o{ CART_ITEMS : "product details"
    ORDERS ||--o{ ORDER_ITEMS : "contains"
    PRODUCTS ||--o{ ORDER_ITEMS : "product details"
```

### 8.2 Data Dictionary

**Users Collection**
| Field Name | Data Type | Description | Attributes |
|---|---|---|---|
| id | String | Unique Identifier (Primary Key) | Auto Generated |
| firstName | String | First Name | Required |
| lastName | String | Last Name | Required |
| email | String | Email Address | Required, Unique |
| password | String | Password | Encrypted |
| role | Enum | User Role/Privilege | ADMIN, EMPLOYEE, CUSTOMER |

**Products Collection**
| Field Name | Data Type | Description | Attributes |
|---|---|---|---|
| id | String | Unique Identifier | Auto Generated |
| title | String | Product Name/Title | Required |
| description | String | Product Details | - |
| price | Double | Price | Greater than zero |
| stock | Integer | Available Quantity | - |
| category | String | Product Category | - |

**Orders Collection**
| Field Name | Data Type | Description | Attributes |
|---|---|---|---|
| id | String | Unique Order ID | Auto Generated |
| userId | String | ID of the User who ordered | Foreign Key (Logical) |
| items | List<OrderItem> | Ordered Products | Embedded Document |
| totalAmount | Double | Total Price | - |
| status | Enum | Order Status | PENDING, PAID, SHIPPED... |
| shippingAddress | String | Shipping Address | Required |

---

## 9. Object Constraint Language (OCL)

OCL is used to specify formal constraints and business rules on our models that cannot be fully expressed by the UML diagrams alone.

### 9.1 User Model Constraints
- **Constraint**: A user's email must be properly formatted (contains @ and domain).
```ocl
context User
inv EmailIsFormatted: self.email.matches('^[A-Za-z0-9+_.-]+@(.+)$')
```

### 9.2 Product Model Constraints
- **Constraint**: The price of a product must be strictly greater than zero, and the stock cannot be negative.
```ocl
context Product
inv ValidPrice: self.price > 0.0
inv NonNegativeStock: self.stock >= 0
```

### 9.3 Cart & Order Constraints
- **Constraint**: The total price of a cart must equal the sum of its items' (price * quantity).
```ocl
context Cart
inv TotalPriceCalculation: 
    self.totalPrice = self.items->collect(i | i.price * i.quantity)->sum()
```

- **Constraint**: An order must contain at least one item.
```ocl
context Order
inv OrderHasItems: self.items->size() > 0
```

- **Constraint**: The total amount of an order must be greater than zero.
```ocl
context Order
inv ValidTotalAmount: self.totalAmount > 0.0
```
