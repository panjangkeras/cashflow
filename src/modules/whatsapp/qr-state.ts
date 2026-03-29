let latestQr: string | null = null;
let connectionState: 'idle' | 'pairing' | 'open' | 'closed' = 'idle';

export function setLatestQr(qr: string | null) {
  latestQr = qr;
  if (qr) connectionState = 'pairing';
}

export function getLatestQr() {
  return latestQr;
}

export function setConnectionState(state: 'idle' | 'pairing' | 'open' | 'closed') {
  connectionState = state;
  if (state === 'open') {
    latestQr = null;
  }
}

export function getConnectionState() {
  return connectionState;
}
