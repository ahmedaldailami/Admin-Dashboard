
function InputField(props) {
  const { label,value, id, extra, type, placeholder, variant, state, disabled, handleChange } =
    props;
  return (
    <div className={`${extra}`}>
      <label
        htmlFor={id}
        className={`text-sm font-medium text-alt-text ${variant === "auth" ? "ml-1.5 font-medium" : "ml-3 font-bold"
          }`}
      >
        {label}
      </label>
      <input
        onChange={(e) => handleChange(e.target.value)}
        value={value}
        disabled={disabled}
        type={type}
        id={id}
        placeholder={placeholder}
        className={`mt-2 flex h-12 w-full items-center justify-center rounded-xl bg-background backdrop-blur-xl p-3 text-sm outline-non placeholder:text-text/ ${disabled === true
          ? "!border-none !bg-gray-100 placeholder:!text-[rgba(255,255,255,0.15)]"
          : state === "error"
            ? "border-red-500 text-red-500 placeholder:text-red-500"
            : state === "success"
              ? "border-green-500 text-green-500 placeholder:text-green-500"
              : "border-gray-200"
          }`}
      />
    </div>
  );
}

export default InputField;
