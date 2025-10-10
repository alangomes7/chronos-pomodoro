import styles from "./styles.module.css";

import { Container } from "../../components/Container";
import { Heading } from "../../components/Heading";
import { MainTemplate } from "../../templates/MainTemplate";
import { DefaultInput } from "../../components/DefaultInput";
import { DefaultButton } from "../../components/DefaultButton";
import { SaveIcon } from "lucide-react";
import { useEffect, useRef } from "react";
import { useTaskContext } from "../../contexts/TaskContext/useTaskContext";
import { showMessage } from "../../adapters/showMessage";
import { TaskActionTypes } from "../../contexts/TaskContext/taskActions";

export function Settings() {
  useEffect(() => {
    document.title = "Configurações - Chronos Pomodoro";
  }, []);

  const { state, dispatch } = useTaskContext();
  const workTimeInputRef = useRef<HTMLInputElement>(null);
  const shortBreakTimeInputRef = useRef<HTMLInputElement>(null);
  const longBreakTimeInputRef = useRef<HTMLInputElement>(null);

  function handleSaveSettings(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formErrors = [];

    const workTime = Number(workTimeInputRef.current?.value);
    const shortBreakTime = Number(shortBreakTimeInputRef.current?.value);
    const longBreakTime = Number(longBreakTimeInputRef.current?.value);
    console.log(workTime, shortBreakTime, longBreakTime);

    if (isNaN(workTime) || isNaN(shortBreakTime) || isNaN(longBreakTime)) {
      formErrors.push("Todos os campos devem ser números");
    }

    if (workTime < 1 || workTime > 60) {
      formErrors.push("O tempo de foco deve estar entre 1 e 99 minutos");
    }

    if (shortBreakTime < 1 || shortBreakTime > 30) {
      formErrors.push(
        "O tempo de descanso curto deve estar entre 1 e 99 minutos"
      );
    }

    if (longBreakTime < shortBreakTime || longBreakTime > 60) {
      formErrors.push(
        "O tempo de descanso longo deve ser maior que o tempo de descanso curto e menor que 60 minutos"
      );
    }

    if (formErrors.length > 0) {
      formErrors.forEach((error) => {
        showMessage.dismiss();
        showMessage.error(error);
      });
      return;
    } else {
      dispatch({
        type: TaskActionTypes.CHANGE_SETTINGS,
        payload: { workTime, shortBreakTime, longBreakTime },
      });
      showMessage.success("Configurações salvas com sucesso!");
    }
  }
  return (
    <>
      <MainTemplate>
        <Container>
          <Heading>Configurações</Heading>
        </Container>

        <Container>
          <p style={styles}>
            Modifique as configurações para tempo de foco, descanso curto e
            descanso longo
          </p>
        </Container>

        <Container>
          <form
            onSubmit={(event) => handleSaveSettings(event)}
            className={styles.form}
          >
            <div className={styles.formRow}>
              <DefaultInput
                id="workTime"
                labelText="Foco"
                ref={workTimeInputRef}
                defaultValue={state.config.workTime}
                type="number"
                min="1"
                max="60"
                maxLength={2}
              />
            </div>
            <div className={styles.formRow}>
              <DefaultInput
                id="workTime"
                labelText="Descanso curto"
                ref={shortBreakTimeInputRef}
                defaultValue={state.config.shortBreakTime}
                type="number"
                min="1"
                max="30"
                maxLength={2}
              />
            </div>
            <div className={styles.formRow}>
              <DefaultInput
                id="workTime"
                labelText="Descanso longo"
                ref={longBreakTimeInputRef}
                defaultValue={state.config.longBreakTime}
                type="number"
                min="1"
                max="60"
                maxLength={2}
              />
            </div>
            <div className={styles.formRow}>
              <DefaultButton
                icon={<SaveIcon />}
                aria-label="Salvar configurações"
                title="Salvar configurações"
              >
                Salvar
              </DefaultButton>
            </div>
          </form>
        </Container>
      </MainTemplate>
    </>
  );
}
