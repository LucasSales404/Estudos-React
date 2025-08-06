import { ChevronLeftIcon } from "lucide-react";
import { useSearchParams } from "react-router-dom";

function TaskPage() {
    const [searchParams] = useSearchParams();
  return (
    <div className="w-screen h-screen bg-slate-500 text-white p-16 flex justify-center">
      <div className="w-[500px] space-y-16 ">
        <div className="flex gap-16">
            <button onClick={() => window.history.back()} className="bg-slate-600 p-2 rounded-[3px] cursor-pointer"><ChevronLeftIcon /></button>
            <h1 className="text-4xl text-slate-100 font-bold text-center">
              Detalhes da Tarefa
            </h1>
        </div>
        <div className="bg-slate-300 p-6 rounded-[3px] text-neutral-700 font-medium">
            <h1>Titulo: {searchParams.get("title")}</h1>
            <p>Descrição: {searchParams.get("description")}</p>
            <p>Data: {searchParams.get("day")}</p>
            <p>Feito: {searchParams.get("isCompleted") ? "Sim" : "Não"}</p>
        </div>
      </div>
    </div>
  );
}
export default TaskPage;
