const API_URL = process.env.EXPO_PUBLIC_API_URL;

export const PLAYER_ENDPOINT = `${API_URL}/player`;
export const USER_ENDPOINT = `${API_URL}/user`;
export const ROOM_ENDPOINT = `${API_URL}/room`;
export const MISSION_ENDPOINT = `${API_URL}/mission`;
export const REFRESH_TOKEN_ENDPOINT = `${API_URL}/refresh-token`;

const MERCURE_URL = `${API_URL}/.well-known/mercure`;

/**
 * --- TOPICS (SSE)  ---
 */
export const ROOM_TOPIC = `${MERCURE_URL}?topic=room`;
export const PLAYER_TOPIC = `${MERCURE_URL}?topic=player`;
