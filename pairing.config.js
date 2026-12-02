const PAIR_BRIDGE_KEY = process.env.PAIR_BRIDGE_KEY || 'KINGMD-PAIR-BRIDGE-2026-25d149ee52d161be9b76029bda1267b7';
const JWT_SECRET = process.env.JWT_SECRET || 'KINGMD-WEBSITE-SESSION-SECRET-2026-7d87fd1b740f3cc5f7be31b5253852c5';
const ENGINE_URLS = [
  (process.env.ENGINE_URL_1 || 'https://king-md-v4-a6ls.onrender.com').replace(/\/+$/, ''),
  (process.env.ENGINE_URL_2 || 'https://king-md-v4-1-az8l.onrender.com').replace(/\/+$/, ''),
];
const ENGINE_URL = process.env.SERVER_ID === 'SERVER-2' ? ENGINE_URLS[1] : ENGINE_URLS[0];