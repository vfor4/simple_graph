// file a/Animal.java
package a;

public class Animal {
    protected int age;
    protected Animal() { }
}

// file b/Dog.java
package b;

import a.Animal;

public class Dog extends Animal {
    void test(Dog otherDog, Animal someAnimal) {
        age = 3;               // OK: this object's inherited field
        otherDog.age = 4;      // OK: accessed through Dog, the subclass itself
        someAnimal.age = 5;    // compile error: age has protected access in Animal
    }

    Animal make() {
        return new Animal();   // compile error: protected constructor outside package a
        // allowed instead: super() in a constructor, or an anonymous subclass: new Animal() { }
    }
}
