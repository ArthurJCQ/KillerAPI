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

async function createMission({ token, content }) {
  const response = http.post('https://api.killerparty.app/mission', {
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ content }),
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

  const { token: playerOneToken } = PLAYERS.at(0);
  const { token: playerTwoToken, id: playerTwoId } = PLAYERS.at(1);
  const { token: playerThreeToken, id: playerThreeId } = PLAYERS.at(2);

  const roomId = await createRoom({ token: playerOneToken });

  await joinRoom(roomId, { id: playerTwoId, token: playerTwoToken });
  await joinRoom(roomId, { id: playerThreeId, token: playerThreeToken });

  await createMission({ token: playerOneToken, content: 'Mission 1' });
  await createMission({ token: playerTwoToken, content: 'Mission 2' });
  await createMission({ token: playerThreeToken, content: 'Mission 3' });

  console.log(roomId, playerOneToken);
  return { roomId, adminToken: playerOneToken };
}

function startParty() {
  console.log('startParty');
  /*   const response = http.request(`https://api.killerparty.app/room/${roomId}`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${adminToken}`,
    },
    body: JSON.stringify({ status: 'IN_GAME' }),
  });

  return json(response.body); */
}

output.data = await addPlayersToRoom();
output.api = { startParty };
