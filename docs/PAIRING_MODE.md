# Pairing Mode Notes

## Chosen prototype mode
The current prototype direction is:
- pairing-based WhatsApp bot
- dedicated disposable bot number
- Node.js backend
- Supabase database
- internal household usage

## Bot number
- stored in live runtime/session
- do not hardcode the real bot number in the repo

## Authorized users
- stored in Supabase
- do not hardcode real household numbers in the repo

## Operational assumptions
- the bot number may need re-pairing
- the bot number is considered replaceable if the account is flagged or banned
- the primary household user numbers should never be used as the bot account

## Technical direction
The application should use a small integration adapter layer that converts provider-specific events into this normalized shape:

```json
{
  "phoneNumber": "628xxxxxxxxxx",
  "text": "keluar 25000 makan siang",
  "messageId": "optional-id"
}
```

Then the normalized message is processed by the same internal service layer.

## Why this design matters
It keeps the business logic reusable even if the WhatsApp integration method changes later.
