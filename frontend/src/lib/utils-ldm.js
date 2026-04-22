import { STORE } from '../mock';
export const waLink = (text) => `https://wa.me/${STORE.whatsapp}?text=${encodeURIComponent(text || 'Olá! Vim do site LDM Móveis.')}`;
export { STORE };
