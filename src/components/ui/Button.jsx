function Button({ text, variant }) {
  let color =
    variant == "primary" ? "bg-black text-white" : "bg-zinc-200 text-black";
  return (
    <button className={"px-4 py-2 font-semibold w-fit text-sm " + color}>
      {text}
    </button>
  );
}

export default Button;
