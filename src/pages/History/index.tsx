import styles from "./styles.module.css";
import { TrashIcon } from "lucide-react";
import { Container } from "../../components/Container";
import { DefaultButton } from "../../components/DefaultButton";
import { Heading } from "../../components/Heading";
import { MainTemplate } from "../../templates/MainTemplate";
import { useTaskContext } from "../../contexts/TaskContext/useTaskContext";
import { formatDate } from "../../utils/formatDate";
import { getTaskStatus } from "../../contexts/TaskContext/getTaskStatus";
import { sortTasks, type SortTasksOptions } from "../../utils/sortTasks";
import { useEffect, useState } from "react";
import { TaskActionTypes } from "../../contexts/TaskContext/taskActions";
import { showMessage } from "../../adapters/showMessage";

export function History() {
  useEffect(() => {
    document.title = "Histórico - Chronos Pomodoro";
  }, []);
  const { state, dispatch } = useTaskContext();
  const [confirmClearHistory, setConfirmClearHistory] = useState(false);
  const hasTasks = state.tasks.length > 0;
  const [sortTasksOptions, setSortTasksOptions] = useState<SortTasksOptions>(
    () => {
      return {
        tasks: sortTasks({ tasks: state.tasks }),
        field: "startDate",
        direction: "desc",
      };
    }
  );

  useEffect(() => {
    setSortTasksOptions((prevState) => ({
      ...prevState,
      tasks: sortTasks({
        tasks: state.tasks,
        field: prevState.field,
        direction: prevState.direction,
      }),
    }));
  }, [state.tasks]);

  useEffect(() => {
    if (!confirmClearHistory) return;
    setConfirmClearHistory(false);
    dispatch({ type: TaskActionTypes.RESET_STATE });
    showMessage.dismiss();
    showMessage.success("Histórico apagado com sucesso!");
  }, [confirmClearHistory, dispatch]);

  useEffect(() => {
    return () => {
      showMessage.dismiss();
    };
  }, []);

  function handleSortTasks({ field }: Pick<SortTasksOptions, "field">) {
    const newDirection = sortTasksOptions.direction === "asc" ? "desc" : "asc";

    setSortTasksOptions({
      direction: newDirection,
      field,
      tasks: sortTasks({
        direction: newDirection,
        tasks: sortTasksOptions.tasks,
        field,
      }),
    });
  }

  function handleResetHistory() {
    showMessage.dismiss();
    showMessage.confirm(
      "Tem certeza que deseja apagar o histórico?",
      (confirmation) => {
        if (confirmation) {
          setConfirmClearHistory(confirmation);
          return;
        }
      }
    );
  }

  return (
    <>
      <MainTemplate>
        <Container>
          <Heading>
            <span>History</span>
            {hasTasks && (
              <span className={styles.buttonContainer}>
                <DefaultButton
                  icon={<TrashIcon />}
                  color="red"
                  aria-label="Apagar todo o histórico"
                  title="Apagar todo o histórico"
                  onClick={handleResetHistory}
                ></DefaultButton>
              </span>
            )}
          </Heading>
        </Container>

        {hasTasks && (
          <Container>
            <div className={styles.responsiveTable}>
              <table>
                <thead>
                  <tr>
                    <th
                      className={styles.thSort}
                      onClick={() => handleSortTasks({ field: "name" })}
                    >
                      Tarefa ↕
                    </th>
                    <th
                      className={styles.thSort}
                      onClick={() => handleSortTasks({ field: "duration" })}
                    >
                      Duração ↕
                    </th>
                    <th
                      className={styles.thSort}
                      onClick={() => handleSortTasks({ field: "startDate" })}
                    >
                      Data ↕
                    </th>
                    <th>Status</th>
                    <th>Tipo</th>
                  </tr>
                </thead>
                <tbody>
                  {sortTasksOptions.tasks.map((task) => {
                    const taskTypeDictionary = {
                      workTime: "Foco",
                      shortBreakTime: "Descanso curto",
                      longBreakTime: "Descaso longo",
                    };

                    return (
                      <tr key={task.id}>
                        <td>{task.name}</td>
                        <td>{task.duration} min</td>
                        <td>{formatDate(task.startDate)}</td>
                        <td>{getTaskStatus(task, state.activeTask)}</td>
                        <td>{taskTypeDictionary[task.type]}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </Container>
        )}
        {!hasTasks && (
          <p className={styles.noTasksP}>
            Ainda não existem tarefas no histórico.
          </p>
        )}
      </MainTemplate>
    </>
  );
}
