package com.shop.billing;

public class Invoice {
    public    String number;    // everywhere
    protected String customer;  // same package, and subclasses in other packages
              String status;    // no modifier (package-private): same package only
    private   long totalCents;  // only inside the top-level class Invoice (nested classes included)
}

//                 class  package  subclass  world
// public            Y       Y        Y        Y
// protected         Y       Y        Y        N
// no modifier       Y       Y        N        N
// private           Y       N        N        N
