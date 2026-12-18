// O(n^2): each += copies everything built so far
String csv = "";
for (String name : names) {
    csv += name + ",";
}

// O(n): one growing buffer
StringBuilder sb = new StringBuilder(names.size() * 16);
for (String name : names) {
    sb.append(name).append(',');
}
String result = sb.toString();

// Often simplest:
String joined = String.join(",", names);
