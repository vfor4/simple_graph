// Turn a unique numeric id into a short code: 0-9, a-z, A-Z = 62 characters.
// 7 characters give 62^7 ≈ 3.5 trillion codes.
public final class Base62 {
    private static final String ALPHABET =
            "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";

    public static String encode(long id) {
        if (id == 0) return "0";
        StringBuilder sb = new StringBuilder();
        while (id > 0) {
            sb.append(ALPHABET.charAt((int) (id % 62)));
            id /= 62;
        }
        return sb.reverse().toString();          // 125 -> "21"
    }

    public static long decode(String code) {
        long id = 0;
        for (char c : code.toCharArray()) id = id * 62 + ALPHABET.indexOf(c);
        return id;
    }
}
// Sequential ids make codes guessable (anyone can enumerate links). If links may be
// private, use random codes with a uniqueness check, or scramble the id first.
