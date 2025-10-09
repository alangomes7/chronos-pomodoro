export function formatSecondsToMinutes(seconds: number) {
  const minutes = Math.floor(seconds / 60);
  const secondsFormated = String(seconds - minutes * 60).padStart(2, "0");
  const minutesFormated = String(minutes).padStart(2, "0");
  return `${minutesFormated}:${secondsFormated}`;
}
