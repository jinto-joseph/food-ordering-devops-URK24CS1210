# FoodRush architecture

FoodRush is a modular monolith: one React SPA, one Express backend process, and one MongoDB database. Backend modules are separated by responsibility but deployed together: authentication, restaurants/menu, orders, simulated payments, delivery/geospatial search and Socket.IO.

Data relationships: a user owns restaurants; restaurants contain menu items; customers create orders; orders can be assigned to delivery partners; each order has one simulated payment record.
