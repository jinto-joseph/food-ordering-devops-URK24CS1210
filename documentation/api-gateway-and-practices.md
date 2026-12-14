# Activity 6 — API Gateway and Microservices Best Practices

## What does an API Gateway do?
An API Gateway acts as a single entry point between client applications and multiple microservices. Instead of the client communicating directly with every service, it sends requests to the gateway, which routes each request to the appropriate service.

### Main responsibilities
- **Centralized entry point:** Provides one common access point for clients.
- **Request routing:** Directs each request to the correct microservice.
- **Authentication:** Helps verify the identity of a user.
- **Rate limiting:** Controls the number of incoming requests.
- **Request management:** Can validate requests and combine responses from services.

### Example in the Online Food Ordering System
- Login request → User Service
- Restaurant search → Restaurant Service
- Food selection → Menu Service
- Order placement → Order Service
- Payment → Payment Service

The API Gateway receives the client request and forwards it to the appropriate service.

## Five microservices best practices
1. **Single responsibility:** Each service should focus on one business capability.
2. **Loose coupling:** Services should depend on one another as little as possible and communicate through well-defined APIs.
3. **Independent deployment:** A service should be deployable without requiring every other service to be redeployed.
4. **Fault isolation:** A failure in one service should be prevented from unnecessarily bringing down other services.
5. **Independent scaling:** Scale only the services that need additional capacity.

## Example
During lunch hours, order traffic may increase. In a microservices design, the Order Service could be scaled independently rather than scaling the entire application.
