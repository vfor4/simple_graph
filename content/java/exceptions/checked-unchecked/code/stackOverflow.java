// Every method call pushes a frame (parameters, locals, return address) on the thread's stack.
// The stack has a fixed size (-Xss, typically 1 MB on 64-bit): too many frames -> StackOverflowError.

// 1. Recursion that never reaches its base case
int factorial(int n) {
    return n * factorial(n - 1);   // missing: if (n <= 1) return 1;
}

// 2. Hidden recursion: toString (or equals, hashCode, JSON) across a two-way relation
class Author {
    List<Book> books;
    public String toString() { return "Author " + books; }        // calls Book.toString
}
class Book {
    Author author;
    public String toString() { return "Book by " + author; }      // calls Author.toString
}
// Lombok @Data on both JPA entities, or Jackson serializing both sides, loops the same way

// 3. Correct but too deep: recursive DFS on a chain of 1,000,000 nodes
// (Java has no tail-call optimization.) Fix: an explicit stack on the heap instead
void visitAll(Node start) {
    Deque<Node> stack = new ArrayDeque<>();
    stack.push(start);
    while (!stack.isEmpty()) {
        Node node = stack.pop();
        visit(node);
        node.children().forEach(stack::push);
    }
}

// The stack trace shows the same few frames repeating: that is the loop to break
// at Author.toString(Author.java:4)
// at Book.toString(Book.java:8)
// at Author.toString(Author.java:4) ...
