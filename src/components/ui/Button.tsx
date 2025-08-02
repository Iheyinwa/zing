import { ArrowIcon } from "../svg/icons";

type FancyButtonProps = {
  text: string;
  classes?: string;
  arrowClass?: string;
};

const FancyButton = ({ text, classes, arrowClass }: FancyButtonProps) => {
  return (
    <button
      className={`inline-flex items-center justify-between gap-4 border rounded-full overflow-hidden button-group ${classes}`}
    >
      <span className="ml-6 w-fit">{text}</span>

      <span
        className={`rounded-full  mr-[6px] grid place-items-center relative ${arrowClass} `}
      >
        <ArrowIcon />
      </span>
    </button>
  );
};

export default FancyButton;
