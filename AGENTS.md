# ShopLedger workshop

## Stack

- Node.js and Express 4 with vanilla HTML, CSS and browser JavaScript.
- Storage uses a single JSON file at data/db.json.

## Module map

- routes/products.js serves the product catalog and lists active coupons.
- routes/orders.js lists, places and cancels orders.
- routes/customers.js lists Khata accounts and records settlements.
- routes/reports.js serves dashboard and GST reports, cart previews and admin export.
- lib/coupons.js normalizes, validates and calculates coupon discounts.
- lib/dates.js formats dates and prepares date keys.
- lib/inventory.js checks stock and handles inventory changes.
- lib/invoice.js builds invoice figures and printable HTML.
- lib/ledger.js manages Khata balances and settlements.
- lib/orders.js creates, retrieves, filters and cancels order records.
- lib/pricing.js computes checkout totals and line-level totals.
- lib/reports.js builds summaries and compares GST invoices with saved orders.
- lib/store.js reads and writes the JSON store and maintains the audit log.
- lib/tax.js resolves GST rates and splits GST into CGST and SGST.

## Commands

- Install the existing dependencies with npm install.
- Start the app with npm start. Use a temporary copy for write-path verification.
- Run tests with node --test.

## Rules

- Characterize existing behaviour before changing it.
- Use in-memory fixtures in tests. Tests never read or write data/db.json.
- Change only the ticket's modules. Keep the fix small and add no dependencies.

## Current ticket

#1 Invoice total and GST breakdown differ from what checkout billed.
Scope is lib/invoice.js. Change lib/tax.js only if needed.
