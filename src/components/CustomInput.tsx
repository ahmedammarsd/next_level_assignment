const CustomInput = ({
  onChange,
}: {
  onChange:
    | React.ChangeEventHandler<HTMLInputElement, HTMLInputElement>
    | undefined;
}) => {
  return (
    <input
      type="text"
      placeholder="Search by ID or Title..."
      onChange={onChange}
    />
  );
};

export default CustomInput;
