const CustomInput = ({
  onChange,
}: {
  onChange:
    | React.ChangeEventHandler<HTMLInputElement, HTMLInputElement>
    | undefined;
}) => {
  return <input type="text" placeholder="Search..." onChange={onChange} />;
};

export default CustomInput;
