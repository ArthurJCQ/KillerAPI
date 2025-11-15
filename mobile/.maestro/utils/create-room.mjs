/* eslint-disable no-undef */

async function createPlayer() {
  const response = http.post('https://api.killerparty.app/player', {
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      name: 'Arthur',
      avatar: 'pumpkin',
    }),
  });

  const { token } = json(response.body);

  return token;
}

async function createRoom() {
  const token = await createPlayer();

  const response = http.post('https://api.killerparty.app/room', {
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ isGameMastered: false }),
  });

  const { id: roomId } = json(response.body);

  return roomId;
}

output.roomId = await createRoom();
