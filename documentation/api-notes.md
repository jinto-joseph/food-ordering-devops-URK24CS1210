# API notes

Protected routes require `Authorization: Bearer <JWT>`. GeoJSON coordinates are `[longitude, latitude]`.

Place-order body example:
```json
{"restaurantId":"RESTAURANT_ID","items":[{"menuItemId":"MENU_ITEM_ID","quantity":2}],"deliveryAddress":"Delivery address","deliveryCoordinates":[76.95,11.01]}
```

Simulated payment body:
```json
{"orderId":"ORDER_ID","outcome":"success"}
```
Outcome may be `success` or `failed`; this does not charge real money.
