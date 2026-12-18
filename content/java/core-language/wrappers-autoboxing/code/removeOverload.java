List<Integer> list = new ArrayList<>(List.of(10, 20, 30));

list.remove(1);                  // remove(int index): removes 20
System.out.println(list);        // [10, 30]

list.remove(Integer.valueOf(10));   // remove(Object): removes the value 10
System.out.println(list);        // [30]
