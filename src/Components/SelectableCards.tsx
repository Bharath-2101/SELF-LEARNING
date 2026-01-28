import { useNavigate } from "react-router-dom";
import type { topicsProps } from "../Utils/Topics";

interface SelectableCardsProps {
  topic: topicsProps;
}

const SelectableCards = ({ topic }: SelectableCardsProps) => {
  const navigate = useNavigate();

  const handleOnclick = () => {
    navigate(topic.path);
  };

  return (
    <div
      onClick={handleOnclick}
      className="
        w-full
        aspect-4/3 sm:aspect-square
        border border-text-muted/20
        cursor-pointer select-none
        bg-card
        text-text-muted
        rounded-xl
        shadow-sm
        transition-all duration-300
        hover:bg-card/70 hover:shadow-xl hover:scale-[1.03]
        active:scale-95
        flex flex-col items-center justify-center
        text-center
        p-4 sm:p-6
      "
    >
      <div className="text-lg sm:text-xl md:text-2xl font-bold leading-snug">
        {topic.name}
      </div>
    </div>
  );
};

export default SelectableCards;
