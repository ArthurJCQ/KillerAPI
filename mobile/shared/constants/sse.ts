const MERCURE_URL = 'https://api.killerparty.app/.well-known/mercure';

/**
 * --- TOPICS (SSE)  ---
 */
export const ROOM_TOPIC = `${MERCURE_URL}?topic=room`;
export const PLAYER_TOPIC = `${MERCURE_URL}?topic=player`;
