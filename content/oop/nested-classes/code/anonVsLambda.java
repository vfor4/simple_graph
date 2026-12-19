public class Button {
    private final String name = "OK";

    void wire(List<Runnable> handlers) {
        handlers.add(new Runnable() {
            private final String name = "handler";

            @Override public void run() {
                System.out.println(this.name);          // "handler": this is the anonymous object
                System.out.println(Button.this.name);   // "OK": the enclosing Button
            }
        });

        // A lambda creates no new scope: this is the enclosing Button
        handlers.add(() -> System.out.println(this.name));   // "OK"
    }
}
