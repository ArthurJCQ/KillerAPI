import { useEffect, useState } from 'react';
import { useNavigate, useOutletContext } from 'react-router-dom';

import { Gallery } from '@/components/Gallery';
import { type SessionQuery } from '@/services/player/types';

import { Hero } from './Hero';
import { Rules } from './Rules';

export function HomePage() {
  const navigate = useNavigate();
  const { session } = useOutletContext<SessionQuery>();
  const [defaultAvatar, setDefaultAvatar] = useState('captain');

  useEffect(() => {
    if (session?.room?.id) {
      navigate(`/room/${session.room.id}`);
    }
  }, [navigate, session?.room?.id]);

  return (
    <>
      <Hero />
      <Gallery
        currentAvatar={defaultAvatar}
        setCurrentAvatar={setDefaultAvatar}
      />
      <Rules />
    </>
  );
}
