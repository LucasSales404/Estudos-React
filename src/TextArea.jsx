function TextArea({ label, placeholder, value, onChange, imageIcon }) {
  return (
    <div className="flex flex-col text-neutral-800 font-medium relative">
      <label htmlFor="description">{label}</label>
      <textarea
        id="description"
        value={value}
        onChange={onChange}
        className="px-11 py-2 rounded-[3px] min-h-[100px] bg-slate-300 border-0 focus:border-2 focus:border-slate-500 focus:outline-none"
        type="text"
        placeholder={placeholder}
      />
      <div className="inputicon w-[20px] h-[20px] absolute left-4 top-[35px] flex items-center justify-center text-neutral-600">
        {imageIcon}
      </div>
    </div>
  );
}
export default TextArea;
