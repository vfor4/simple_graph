class Repository<T> {
    // T item = new T();                 // error: T is unknown at runtime
    // T[] items = new T[10];            // error: generic array creation
    // if (obj instanceof T) { }         // error: cannot check an erased type
    // static T cache;                   // error: static members cannot use T

    private final Class<T> type;         // workaround: pass a type token

    Repository(Class<T> type) { this.type = type; }

    T create() throws ReflectiveOperationException {
        return type.getDeclaredConstructor().newInstance();
    }

    @SuppressWarnings("unchecked")
    T[] newArray(int size) {
        return (T[]) Array.newInstance(type, size);
    }
}
