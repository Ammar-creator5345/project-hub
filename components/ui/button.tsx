interface CustomButton {
  title: string;
  className?: string;
  buttonType?: "button" | "submit" | "reset";
}

const CustomButton = ({
  title,
  className,
  buttonType = "button",
}: CustomButton) => {
  return (
    <button
      type={buttonType}
      className={`font-semibold cursor-pointer bg-blue-500 text-white rounded-full py-2 px-8 hover:bg-blue-700 bg-none transition-all ${className}`}
    >
      {title}
    </button>
  );
};

export default CustomButton;
