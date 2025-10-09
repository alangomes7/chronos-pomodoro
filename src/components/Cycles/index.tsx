import styles from "./styles.module.css";
import { useTaskContext } from "../../contexts/TaskContext/useTaskContext";
import { getNextCycleType } from "../../utils/getNextCycleType";
import { getNextCycle } from "../../utils/getNextCycle";

export function Cycles() {
  const { state } = useTaskContext();

  const cycleStep = Array.from({ length: state.currentCycle });
  const cycleTypeDescriptionMap = {
    workTime: "Focus",
    shortBreakTime: "Short break",
    longBreakTime: "Long break",
  };
  return (
    <div className={styles.cycles}>
      <span>Ciclos:</span>
      <div className={styles.cyclesDots}>
        {cycleStep.map((_, index) => {
          return (
            <span
              key={getNextCycle(index)}
              className={`${styles.cycleDot} ${
                styles[getNextCycleType(getNextCycle(index))]
              }`}
              aria-label={`Cycle focus indicator: ${
                cycleTypeDescriptionMap[getNextCycleType(getNextCycle(index))]
              }`}
              title={`Cycle focus indicator: ${
                cycleTypeDescriptionMap[getNextCycleType(getNextCycle(index))]
              }`}
            ></span>
          );
        })}
      </div>
    </div>
  );
}
