interface MidProps {
  temperature: number;
  condition: string;
}

const Mid = ({ temperature, condition }: MidProps) => {
  const weatherEmoji =
    /rain|drizzle|shower|thunder/i.test(condition)
      ? "🌧️"
      : /sun|clear/i.test(condition)
      ? "🌤️"
      : "🌥️";

  return (
    <div className="flex items-center gap-4 text-white mt-5">
      <p className="text-8xl">{weatherEmoji}</p>

      <h1 className="text-6xl font-bold">
        {temperature}
        <sup className="text-3xl align-super">°C</sup>
      </h1>
    </div>
  );
};

export default Mid;