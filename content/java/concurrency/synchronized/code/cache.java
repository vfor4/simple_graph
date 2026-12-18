@Service
public class RateCache {
    private final Map<String, BigDecimal> rates = new LinkedHashMap<>(16, 0.75f, true);

    public synchronized BigDecimal get(String currency) {
        return rates.get(currency);
    }

    public synchronized void put(String currency, BigDecimal rate) {
        rates.put(currency, rate);
        if (rates.size() > 100) {
            rates.remove(rates.keySet().iterator().next());
        }
    }
}
