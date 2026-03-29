# Session Persistence Note

Current state:
- WhatsApp auth/session data is expected in `./sessions`
- This is enough for a quick MVP
- It may not survive every deploy/rebuild on Railway

Implication:
- You may need to re-scan QR after some deploys
- This is acceptable for fast internal prototyping, but not ideal long term

Future improvement:
- move auth state to persistent storage
- or attach a persistent volume if available and suitable
