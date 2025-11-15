/* eslint-disable no-undef */

async function createPlayer({ name, avatar }) {
  const response = http.post('https://api.killerparty.app/player', {
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      name,
      avatar,
    }),
  });

  const { id, token } = json(response.body);

  return { id, token };
}

async function createRoom({ token }) {
  const response = http.post('https://api.killerparty.app/room', {
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ isGameMastered: false }),
  });

  return json(response.body).id;
}

async function joinRoom(room, { id, token }) {
  const response = http.request(`https://api.killerparty.app/player/${id}`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ room: room }),
  });

  return json(response.body);
}

async function addPlayersToRoom() {
  const PLAYERS = [
    { name: 'Arthur', avatar: 'mummy' },
    { name: 'Mehdi', avatar: 'pumpkin' },
    { name: 'Etienne', avatar: 'clown' },
  ];

  for (const player of PLAYERS) {
    const { id, token } = await createPlayer(player);

    player.id = id;
    player.token = token;
  }

  const roomId = await createRoom({ token: PLAYERS.at(0).token });

  await joinRoom(roomId, PLAYERS[1]);
  await joinRoom(roomId, PLAYERS[2]);

  return roomId;
}

output.roomId = await addPlayersToRoom();
