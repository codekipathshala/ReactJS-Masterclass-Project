function Input({label, type, placeholder, register}) {
  return (
    <div className="grid grid-cols-1 gap-2">
      <label>{label}</label>
      <input {...register(label)} type={type} placeholder={placeholder} />
    </div>
  );
}

export default Input;
