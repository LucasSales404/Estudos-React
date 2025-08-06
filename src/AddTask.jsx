import { useState } from "react";
import ButtonPrimary from "./ButtonPrimary";
import Input from "./Input";
import TextArea from "./TextArea";
import { Calendar1, Captions, StickyNote } from "lucide-react";

function AddTask({ onClick }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [date, setDate] = useState("");
  function task() {
    return {
      title,
      description,
      date: date,
      isCompleted: false,
    };
  }
  return (
    <div className="space-y-2 bg-slate-200 p-10 rounded-[3px] shadow h-[450px] flex flex-col justify-center item">
      <h1 className="text-xl font-bold text-slate-500 text-center">
        Adicionar tarefa
      </h1>
      <Input
        label="Título"
        type="text"
        placeholder="Insira o titulo da tarefa"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        imageIcon={<StickyNote />}
      />
      <TextArea
        label="Descrição"
        placeholder="Insira a descrição da tarefa"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        imageIcon={<Captions />}
      />
      <Input
        label="Data"
        type="date"
        placeholder="Insira a data da tarefa"
        onChange={(e) => setDate(e.target.value)}
        value={date}
        imageIcon={<Calendar1 />}
      />
      <ButtonPrimary
        text="Adicionar tarefa"
        onClick={() => {
          const result = onClick(task());
          if (result !== false) {
            setTitle("");
            setDescription("");
            setDate("");
          }
        }}
      />
    </div>
  );
}

export default AddTask;
