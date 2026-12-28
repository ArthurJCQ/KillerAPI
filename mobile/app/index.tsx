import { Home } from '@/features/home';
import { useRoomRedirect } from '@/shared/hooks/use-room-redirect';

export default function HomePage() {
  useRoomRedirect();

  return <Home />;
}
