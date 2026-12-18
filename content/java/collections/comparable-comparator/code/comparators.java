record Employee(String dept, String name, int salary, LocalDate hired) { }

Comparator<Employee> byDeptThenSalaryDesc =
        Comparator.comparing(Employee::dept)
                  .thenComparing(Employee::salary, Comparator.reverseOrder())
                  .thenComparing(Employee::name);

employees.sort(byDeptThenSalaryDesc);

Comparator<Employee> byHired = Comparator.comparing(Employee::hired,
        Comparator.nullsLast(Comparator.naturalOrder()));   // null dates go last

Comparator<Employee> bySalary = Comparator.comparingInt(Employee::salary);   // no boxing
