// message Order {
//   string order_id = 1;
//   int64 amount_cents = 2;
//   int32 quantity = 3;
// }
Order order = Order.newBuilder().setOrderId("o-42").setAmountCents(1999).build();

String json = JsonFormat.printer().print(order);
// {
//   "orderId": "o-42",          field names become lowerCamelCase
//   "amountCents": "1999"       int64 is written as a JSON string
// }                             quantity = 0 is the default value: left out

// The parser accepts both "orderId" and "order_id"
Order.Builder builder = Order.newBuilder();
JsonFormat.parser().merge("{\"order_id\":\"o-42\"}", builder);

// Unknown JSON fields are an error by default
JsonFormat.parser().ignoringUnknownFields().merge(json, builder);
