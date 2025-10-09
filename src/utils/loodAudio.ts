import myAudio from "../assets/audios/beep.mp3";
export function loadAudio() {
  const audio = new Audio(myAudio);
  audio.load();
  return () => {
    audio.currentTime = 0;
    audio.play().catch((error) => console.log("Error playing audio", error));
  };
}
