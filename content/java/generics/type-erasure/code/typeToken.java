// The type argument of a superclass IS kept in the class file:
abstract class TypeReference<T> {
    final Type type = ((ParameterizedType) getClass().getGenericSuperclass())
            .getActualTypeArguments()[0];
}

Type t = new TypeReference<List<Order>>() {}.type;   // java.util.List<Order>

// Jackson uses exactly this trick:
List<Order> orders = mapper.readValue(json, new com.fasterxml.jackson.core.type.TypeReference<List<Order>>() {});
