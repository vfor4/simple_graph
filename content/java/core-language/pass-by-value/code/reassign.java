static void reassign(StringBuilder sb) {
    sb = new StringBuilder("new");     // changes only the local copy of the reference
}

static void mutate(StringBuilder sb) {
    sb.append(" world");               // changes the object both references point to
}

StringBuilder text = new StringBuilder("hello");
reassign(text);
System.out.println(text);              // hello
mutate(text);
System.out.println(text);              // hello world
