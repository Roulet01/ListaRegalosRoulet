import type { Gift, LetterConfig, SpecialUser } from '../types';

export const INITIAL_LETTER: LetterConfig = {
  titulo: 'Queridos Reyes Magos, Familia y Amigos 🎄',
  subtitulo: 'Bienvenidos a mi lista oficial de deseos de Navidad y Cumpleaños',
  parrafos: [
    '¡Hola! Aquí tenéis mi lista de cosas que me harían ilusión para Navidad, Reyes o mi Cumpleaños.',
    'En cada una podéis ver los detalles, el precio y el enlace. Si os pedís alguna, marcadla como comprada para que nadie la repita.',
    '¡Muchas gracias!'
  ],
  firma: 'Con mucho cariño, Raúl ❤️',
  temporada: 'Navidad 2026 & Cumpleaños',
  ultimaActualizacion: new Date().toISOString()
};

// No gifts by default - Raúl will populate his own gifts
export const INITIAL_GIFTS: Gift[] = [];

// No initial special users by default
export const INITIAL_SPECIAL_USERS: SpecialUser[] = [];
