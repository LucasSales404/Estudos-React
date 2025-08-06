function ButtonPrimary({text, onClick}) {
    return (
        <button onClick={onClick} className="bg-slate-500 cursor-pointer mt-4 hover:bg-slate-700 text-white font-bold py-2 px-4 rounded">{text}</button>
    );
}
export default ButtonPrimary