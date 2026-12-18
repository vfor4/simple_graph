interface Walker  { default String move() { return "walk"; } }
interface Swimmer { default String move() { return "swim"; } }

// Does not compile without the override: two unrelated defaults conflict.
class Duck implements Walker, Swimmer {
    @Override
    public String move() {
        return Walker.super.move() + " and " + Swimmer.super.move();
    }
}
