# PRD — WhatsApp Cashflow Bot (Family)

## 1. Overview

A WhatsApp-based household cashflow bot that allows a small family (initially the user and spouse) to record income and expenses through simple chat commands. The bot stores transactions in a shared Supabase database and returns simple daily/monthly summaries through WhatsApp replies.

Initial delivery target:
- internal family use
- one household
- two approved WhatsApp numbers
- one shared financial dataset
- pairing-based WhatsApp integration for MVP/prototyping

## 2. Problem

Household cashflow tracking often fails because entering data in an app feels like extra work. A WhatsApp bot reduces friction by letting family members record transactions in a chat they already use daily.

## 3. Goals

- Make transaction entry fast enough to be used every day
- Allow two family members to record cashflow into one shared dataset
- Provide simple balance and report queries through chat
- Keep the first version operationally simple and easy to evolve later

## 4. Non-Goals (MVP)

- Multi-family SaaS platform
- Complex user account management
- OCR receipt scanning
- Budget approvals and advanced workflows
- Formal accounting / ledger compliance
- Production-grade official WhatsApp Business API integration in phase 1

## 5. Primary Users

### Owner
- primary operator / household admin
- can see all data
- can manage settings later
- can delete or correct entries more broadly

### Member
- spouse / second household user
- can add transactions
- can view household summaries
- can remove their own recent entries

## 6. Core Use Cases

1. Record an expense from WhatsApp in seconds
2. Record an income event from WhatsApp in seconds
3. Ask for today’s report
4. Ask for this month’s report
5. View recent transactions
6. Delete the most recent transaction when an input mistake happens

## 7. MVP Scope

### Included
- approved-number access control
- shared household data model
- create expense transaction
- create income transaction
- category matching by keywords
- daily report
- monthly report
- recent transactions
- delete last transaction
- help/menu command
- message logging for audit/debugging

### Excluded for now
- file/image upload
- receipt OCR
- recurring transaction automation
- family invitations
- dashboard UI
- export CSV/PDF
- analytics charts
- advanced natural-language parsing

## 8. Product Principles

- Fast to use
- Minimal command friction
- Safe enough for household finance notes
- Easy to recover from bad inputs
- Easy to extend later

## 9. UX Principles

- Commands should be short and forgiving
- Replies should be concise and readable in chat
- Error messages should show a valid example
- Reports should be useful without being too verbose

## 10. Functional Requirements

### FR-1 Access Control
Only approved WhatsApp numbers may use the bot.

### FR-2 Expense Entry
A user can send a message like:
- `keluar 25000 makan siang`
The bot records an expense transaction.

### FR-3 Income Entry
A user can send a message like:
- `masuk 500000 transfer`
The bot records an income transaction.

### FR-4 Automatic Member Attribution
The bot determines who sent the message using the sender’s WhatsApp number.

### FR-5 Category Classification
The bot attempts to map transaction notes to a category using keyword rules. If no category matches, a default category is used.

### FR-6 Daily Report
Users can request a summary for today.

### FR-7 Monthly Report
Users can request a summary for the current month.

### FR-8 Recent Transactions
Users can request the most recent transactions.

### FR-9 Delete Last Transaction
Users can delete the last transaction they created. Owners may later be allowed to delete more broadly.

### FR-10 Help Command
The bot shows supported commands and examples.

### FR-11 Audit Logging
Incoming messages, parsed intent, result, and bot response should be logged.

## 11. Non-Functional Requirements

- Timezone-aware for Asia/Jakarta
- Currency formatting in IDR
- Reasonable duplicate protection when message IDs are available
- Soft delete preferred over hard delete
- Secrets must stay server-side
- Service should be deployable to a small VPS

## 12. Data Model Summary

Main entities:
- households
- household_members
- categories
- transactions
- message_logs
- bot_settings

## 13. Success Criteria for MVP

- User and spouse can both record transactions from WhatsApp
- Reports return correct totals for current day/month
- Common transaction inputs succeed reliably
- Mistakes can be corrected by deleting the latest entry
- Data remains available in one shared database

## 14. Risks

### Operational Risk
Pairing-based WhatsApp integrations may disconnect, require re-pairing, or face account restrictions.

### Parsing Risk
Free-text messages can be ambiguous.

### Data Accuracy Risk
Users may mistype amount/category/note.

## 15. Mitigations

- Use a dedicated bot number, not a primary personal number
- Keep commands simple and explicit
- Return clear confirmations after every write
- Support deletion of recent mistaken entries
- Log all inbound/outbound events for debugging

## 16. Future Enhancements

- Web dashboard for reports and corrections
- Category management commands
- Export CSV
- Recurring transactions
- Budget tracking by category
- Attachment/receipt storage
- Migration to a more stable official WhatsApp provider if needed
