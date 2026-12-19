// Before: three groups of people request changes to the same class
class InvoiceService {
    long totalCents(Invoice invoice) { /* tax and discount rules: finance */ }
    byte[] renderPdf(Invoice invoice) { /* layout and fonts: design */ }
    void save(Invoice invoice)        { /* SQL: database team */ }
}

// After: each class has one reason to change
class InvoiceCalculator  { long totalCents(Invoice invoice) { /* ... */ } }
class InvoicePdfRenderer { byte[] render(Invoice invoice)   { /* ... */ } }
class InvoiceRepository  { void save(Invoice invoice)       { /* ... */ } }

// A new tax rule now touches only InvoiceCalculator,
// and cannot break PDF rendering or persistence by accident.
