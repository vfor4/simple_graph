class Animal {
    String sound() { return "..."; }
    String greet(Animal other) { return "Animal meets animal"; }
}

class Dog extends Animal {
    @Override String sound() { return "Woof"; }                 // override
    String greet(Dog other) { return "Dog meets dog"; }         // overload, not override!
}

Animal a = new Dog();
Dog d = new Dog();
a.sound();        // "Woof": runtime class decides
a.greet(d);       // "Animal meets animal": a's declared type has only greet(Animal)
d.greet(d);       // "Dog meets dog"
d.greet(a);       // "Animal meets animal": argument's declared type is Animal
