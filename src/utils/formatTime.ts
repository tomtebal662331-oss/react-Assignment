export function formatTime(elapsedTime: number): string {
  const minutes = Math.floor(elapsedTime / 60_000);
  const seconds = Math.floor((elapsedTime % 60_000) / 1_000);
  const centiseconds = Math.floor((elapsedTime % 1_000) / 10);

  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}.${String(centiseconds).padStart(2, '0')}`;
}
