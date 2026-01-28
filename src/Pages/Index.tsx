import SelectableCards from "../Components/SelectableCards";
import { topics } from "../Utils/Topics";

const Index = () => {
  return (
    <div className="min-h-screen w-full bg-container text-text-muted flex flex-col">
      <div className="w-full flex justify-center items-center py-6 sm:py-8">
        <h1 className="text-text font-black text-3xl sm:text-4xl md:text-5xl text-center">
          Topics for Practice
        </h1>
      </div>

      <div className="flex-1 w-full px-4 sm:px-10 md:px-24 lg:px-[20%] pb-6 overflow-y-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {topics.map((topic, index) => (
            <SelectableCards key={index} topic={topic} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Index;
