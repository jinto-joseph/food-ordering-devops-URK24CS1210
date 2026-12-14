# Activity 7 — Monolithic vs Microservices Architecture

## Comparison

| Criteria | Monolithic architecture | Microservices architecture |
|---|---|---|
| Structure | One integrated application | Multiple independent services |
| Deployment | Deploy the application as one unit | Services can be deployed independently |
| Scaling | Often scale the application as a whole | Scale selected services |
| Fault isolation | A failure may affect more of the application | Failures can be isolated when designed well |
| Development complexity | Often simpler to start | More distributed-system complexity |
| Technology flexibility | Usually more uniform | Services can use different technologies |

## Recommendation
For the initial version of this Online Food Ordering System, I would choose a monolithic architecture. It is easier to develop, test and deploy as a student project because the application is maintained as one integrated unit. If the platform grows and individual capabilities need independent scaling or deployment, it can later be considered for decomposition into microservices.

## Important distinction
An application feature describes **what the application does** (for example, placing an order). A microservice describes **how the software is divided** into independently deployable components (for example, an Order Service). A feature is not automatically a microservice.
