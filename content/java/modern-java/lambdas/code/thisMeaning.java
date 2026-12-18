class Greeter {
    String name = "outer";

    void run() {
        Runnable lambda = () -> System.out.println(this.name);   // "outer": this = Greeter

        Runnable anonymous = new Runnable() {
            String name = "inner";
            @Override public void run() {
                System.out.println(this.name);                   // "inner": this = the Runnable
            }
        };
        lambda.run();
        anonymous.run();
    }
}
