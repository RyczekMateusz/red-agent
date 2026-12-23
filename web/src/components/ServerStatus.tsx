import { useQuery } from '@tanstack/react-query';
import { getHealth } from '../lib/api';

export function ServerStatus() {
  const { isPending, isError } = useQuery({
    queryKey: ['health'],
    queryFn: getHealth,
    retry: 1,
  });

  if (isPending) {
    return <p role="status">Sprawdzam serwer</p>;
  }
  if (isError) {
    return <p role="status">Serwer lub baza nie działa.</p>;
  }
  return <p role="status">Serwer ok</p>;
}
