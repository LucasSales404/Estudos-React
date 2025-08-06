import { AlertTriangle } from "lucide-react";

export default function CardAlert({ isVisible, message, onClose }) {
  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 flex justify-center items-center bg-black/30 backdrop-blur-sm">
      <div className="bg-slate-600 w-[400px] h-[150px] rounded-[3px] p-6 flex flex-col gap-3">
        <div className="header-card flex items-center gap-[5px]">
          <AlertTriangle className="text-slate-200" />
          <h2 className="text-slate-200">Alerta</h2>
        </div>
        <div className="content-card flex justify-center items-center">
          <p className="text-slate-200">{message}</p>
        </div>
        <div className="buttton-card flex justify-center items-center">
          <button
            onClick={onClose}
            className="bg-slate-300 text-neutral-700 font-medium w-[55px] h-[35px] cursor-pointer hover:bg-slate-500 hover:text-slate-100 rounded-[3px]"
          >
            Ok
          </button>
        </div>
      </div>
    </div>
  );
}
