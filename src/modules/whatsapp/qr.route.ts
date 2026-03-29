import { Router } from 'express';
import QRCode from 'qrcode';
import { getConnectionState, getLatestQr } from './qr-state.js';

export const qrRouter = Router();

qrRouter.get('/qr', async (_req, res) => {
  const qr = getLatestQr();
  const state = getConnectionState();

  if (!qr) {
    return res.status(200).send(`
      <html>
        <head><title>WhatsApp QR</title></head>
        <body style="font-family: sans-serif; padding: 24px;">
          <h2>Status: ${state}</h2>
          <p>QR belum tersedia. Kalau bot sudah connect, ini normal.</p>
        </body>
      </html>
    `);
  }

  const dataUrl = await QRCode.toDataURL(qr);

  return res.status(200).send(`
    <html>
      <head><title>WhatsApp QR</title></head>
      <body style="font-family: sans-serif; padding: 24px; text-align: center;">
        <h2>Scan QR WhatsApp Bot</h2>
        <p>Status: ${state}</p>
        <img src="${dataUrl}" alt="WhatsApp QR" style="max-width: 320px; width: 100%; height: auto;" />
        <p>Scan pakai nomor bot yang mau dipair.</p>
      </body>
    </html>
  `);
});
