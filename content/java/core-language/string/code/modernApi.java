" \u2003hi\u2003 ".trim();      // trim removes only chars <= U+0020
" \u2003hi\u2003 ".strip();     // "hi": strip uses Character.isWhitespace (Java 11)
"   ".isBlank();                // true (Java 11)
"ab".repeat(3);                 // "ababab" (Java 11)
"a\nb\n".lines().count();       // 2 (Java 11)

String json = """
        {
          "name": "Ann"
        }
        """;                    // text block (Java 15)
