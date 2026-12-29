const Input = ({
  type = "text",
  name,
  required = false,
  placeholder,
  className = "",
  ...props
}) => {
  return (
    <input
      type={type}
      name={name}
      required={required}
      placeholder={placeholder}
      className={`mt-1 w-full rounded-lg border px-4 py-2 focus:outline-none focus:ring focus:ring-blue-300 ${className}`}
      {...props}
    />
  );
};

export default Input;
