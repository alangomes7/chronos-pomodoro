export function getTaskType(type: string) {
  switch (type) {
    case "workTime":
      return "foco";
    case "shortBreakTime":
      return "descanso curto";
    case "longBreakTime":
      return "descanso longo";
    default:
      return "erro";
  }
}
