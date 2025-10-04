import { counterItems } from "../constants";
import CountUp from "react-countup";

const AnimatedCounter = () => {
  return (
    <div id="counter" className="padding-x-lg mt-32 xl:mt-0">
      <div className="mx-auto grid-4-cols">
        {counterItems.map((item) => (
          <div
            key={item.label}
            className="bg-zinc-900 p-7 flex flex-col justify-center"
          >
            <div className="counter-number text-white font-bold text-5xl mb-2">
              {typeof item.value === "number" ? (
                <CountUp end={item.value} suffix={item.suffix} />
              ) : (
                <span className="md:text-2xl">{item.value}</span>
              )}
            </div>
            <div className="text-white-50 text-lg">{item.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AnimatedCounter;
