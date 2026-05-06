# EasyBuy - Microservices E-commerce Backend

## 📌 Overview
EasyBuy is a scalable e-commerce backend built using a **microservices architecture**.  
It is designed to handle real-world scenarios like user management, product catalog, cart operations, order processing, and payments.

The system is structured for **high scalability, modularity, and maintainability**, following modern backend design principles.

---

## 🏗️ System Architecture

### 1. Client Layer
- Web UI (React)
- Communicates with backend via REST APIs

---

### 2. API Gateway
Acts as the **single entry point** for all client requests.

#### Responsibilities:
- Request routing to appropriate microservices
- Authentication & Authorization (JWT)
- Rate limiting
- Centralized logging

---

### 3. Microservices Layer

#### 🔹 User Service
- User registration & login
- JWT token generation
- Profile management

---

#### 🔹 Product Service
- Product catalog management
- Search and filtering
- Inventory tracking

---

#### 🔹 Cart Service
- Add/remove items from cart
- Maintain user session cart
- Uses caching for faster access

---

#### 🔹 Order Service
- Order placement
- Order history
- Order status tracking

---

#### 🔹 Payment Service
- Payment processing
- Integration with external payment gateways
- Payment status updates

---

#### 🔹 Recommendation Service (Planned 🚀)
- AI-based product recommendations

##### Based on:
- User age
- Search patterns
- Purchase history

---

## 🔄 Request Flow

Client → API Gateway → Microservices  
(Service-to-service communication handled internally)

---

## 🛠️ Tech Stack

- **Java**
- **Spring Boot**
- **Spring Cloud**
- **Maven**
- **REST APIs**
- **JWT Authentication**
- **Caching (Redis)**

---

## 📦 Project Structure
easybuy/
├── api-gateway/
├── product-service/
├── service-registry/
├── README.md
├── .gitignore


---

## 🚀 How to Run the Project

### Step 1: Start Service Registry
```bash
cd service-registry
mvn spring-boot:run

### Step 2: Start Product Service
cd product-service
mvn spring-boot:run

### Step 3: Start API Gateway
cd api-gateway
mvn spring-boot:run

🔄 Request Flow

Client → API Gateway → Product Service
(Service discovery handled via Service Registry)

🧪 Testing
Basic test classes included for each service
Can be extended using JUnit and integration testing
📈 Future Enhancements
Add authentication (Spring Security / JWT)
Add centralized configuration (Config Server)
Implement inter-service communication (Feign Client)
Add distributed tracing (Zipkin)
Add messaging system (Kafka / RabbitMQ)
Add caching (Redis)
💡 Key Learnings
Microservices architecture design
API Gateway pattern
Service discovery mechanism
Spring Boot project structuring
Clean separation of concerns
👨‍💻 Author

Abir Meddya
