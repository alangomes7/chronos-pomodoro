import styles from "./styles.module.css";

import { Container } from "../../components/Container";
import { Heading } from "../../components/Heading";
import { MainTemplate } from "../../templates/MainTemplate";
import { DefaultInput } from "../../components/DefaultInput";
import { DefaultButton } from "../../components/DefaultButton";
import { SaveIcon } from "lucide-react";
import { useRef } from "react";
import { useTaskContext } from "../../contexts/TaskContext/useTaskContext";
import { showMessage } from "../../adapters/showMessage";

export function Settings() {
  const { state } = useTaskContext();
  const workTimeInputRef = useRef<HTMLInputElement>(null);
  const shortBreakTimeInputRef = useRef<HTMLInputElement>(null);
  const longBreakTimeInputRef = useRef<HTMLInputElement>(null);

  function handleSaveSettings(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    showMessage.dismiss();

    const formErrors = [];

    const workTime = Number(workTimeInputRef.current?.value);
    const shortBreakTime = Number(shortBreakTimeInputRef.current?.value);
    const longBreakTime = Number(longBreakTimeInputRef.current?.value);
    console.log(workTime, shortBreakTime, longBreakTime);

    if (isNaN(workTime) || isNaN(shortBreakTime) || isNaN(longBreakTime)) {
      formErrors.push("Todos os campos devem ser números");
    }

    if (formErrors.length > 0) {
      formErrors.forEach((error) => {
        showMessage.error(error);
      });
      return;
    } else {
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
              />
            </div>
            <div className={styles.formRow}>
              <DefaultInput
                id="workTime"
                labelText="Descanso curto"
                ref={shortBreakTimeInputRef}
                defaultValue={state.config.shortBreakTime}
              />
            </div>
            <div className={styles.formRow}>
              <DefaultInput
                id="workTime"
                labelText="Descanso longo"
                ref={longBreakTimeInputRef}
                defaultValue={state.config.longBreakTime}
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
