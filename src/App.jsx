import Tasks from "./Tasks";
import AddTask from "./AddTask";
import { useState } from "react";
import CardAlert from "./CardAlert";
function App() {
  const [alertVisible, setAlertVisible] = useState(false);
  const [alertMessage, setAlertMessage] = useState("");
  function showAlert(message) {
    setAlertMessage(message);
    setAlertVisible(true);
  }

  function hideAlert() {
    setAlertVisible(false);
    setAlertMessage("");
  }

  const [tasks, setTasks] = useState([
    {
      id: 0,
      title: "Estudar React",
      description: "Estudar React com Vite",
      day: "Segunda-feira",
      isCompleted: false,
    },
    {
      id: 1,
      title: "Estudar Vue",
      description: "Estudar Vue com Vite",
      day: "Terça-feira",
      isCompleted: false,
    },
    {
      id: 2,
      title: "Estudar Angular",
      description: "Estudar Angular com Vite",
      day: "Quarta-feira",
      isCompleted: false,
    },
  ]);

  function onTaskClick(taskId) {
    const newTasks = tasks.map((task) =>
      task.id === taskId ? { ...task, isCompleted: !task.isCompleted } : task
    );
    setTasks(newTasks);
  }
  function deleteTask(taskId) {
    if(!confirm("Tem certeza que deseja excluir essa tarefa?")) return
    const newTasks = tasks.filter((task) => task.id !== taskId);
    setTasks(newTasks);
    showAlert("Tarefa excluída com sucesso");
  }
  function addNewTask(task) {
    if (task.title === "" || task.description === "" || task.date === "") {
      showAlert("Preencha todos os campos");
      return false;
    } else if (tasks.find((t) => t.title === task.title)) {
      showAlert("Já existe uma tarefa com esse título");
      return false;
    }
    const newTasks = [...tasks, task];
    setTasks(newTasks);
    return true;
  }
  return (
    <div className="w-screen bg-slate-500 text-white p-16 flex justify-center relative">
      <div className="w-[500px] space-y-16 ">
        <h1 className="text-4xl text-slate-100 font-bold text-center">
          Gerenciar Tarefas
        </h1>
        <AddTask onClick={addNewTask} />
        <Tasks
          tasks={tasks}
          onTaskClick={onTaskClick}
          deleteTask={deleteTask}
        />
      </div>
      <CardAlert
        isVisible={alertVisible}
        message={alertMessage}
        onClose={hideAlert}
      />
    </div>
  );
}

export default App;
