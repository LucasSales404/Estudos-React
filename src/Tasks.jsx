import { ChevronRightIcon, CloudAlert, TrashIcon } from "lucide-react";
import { useNavigate } from "react-router-dom";

function Tasks({tasks, onTaskClick, deleteTask}) {
  const navigate = useNavigate();
  function onSeeDetailsClick(task) {
    navigate(`/task?title=${task.title}&description=${task.description} &day=${task.day}`);
  }
  return (
    <ul className="space-y-2 bg-slate-200 p-8 rounded-[3px] shadow min-h-[250px] flex flex-col ">
       <h1 className="text-xl font-bold text-slate-500 text-center">Suas tarefas</h1>
      {tasks.length === 0 ? (
        <div className="flex flex-col gap-2 justify-center items-center  h-[160px]">
          <CloudAlert className="text-neutral-600 w-13 h-13" />
          <p className="text-center text-neutral-600 text-xl font-medium">
            Nenhuma tarefa cadastrada
          </p>
        </div>
      ) : (
        tasks.map((task) => (
          <li
            className="p-2 rounded-[3px] h-[55px] cursor-pointer flex gap-2"
            key={task.id}
          >
            <button
              onClick={() => onTaskClick(task.id)}
              className={`bg-slate-400 text-left py-2 px-4 w-full rounded-[3px] cursor-pointer hover:bg-slate-600 font-medium 
              ${task.isCompleted && "line-through"}`}
            >
              {task.title}
            </button>
            <button onClick={() => onSeeDetailsClick(task)} className="bg-slate-400 p-2 rounded-[3px] cursor-pointer">
              <ChevronRightIcon />
            </button>
            <button
              onClick={() => deleteTask(task.id)}
              className="bg-slate-400 p-2 rounded-[3px] cursor-pointer"
            >
              <TrashIcon />
            </button>
          </li>
        ))
      )}
    </ul>
  );
}
export default Tasks;
