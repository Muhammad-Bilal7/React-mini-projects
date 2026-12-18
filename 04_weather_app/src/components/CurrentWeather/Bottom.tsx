import { Droplets, Wind, Gauge, Eye } from "lucide-react";

interface BottomProps {
  humidity: number;
  windSpeed: number;
  pressure: number;
  visibility: number;
}

const Bottom = ({ humidity = 12, windSpeed = 13, pressure = 14, visibility = 15 }: BottomProps) => {
  const details = [
    {
      icon: Droplets,
      name: "Humidity",
      value: `${humidity}%`,
    },
    {
      icon: Wind,
      name: "Wind Speed",
      value: `${windSpeed} km/h`,
    },
    {
      icon: Gauge,
      name: "Pressure",
      value: `${pressure} hPa`,
    },
    {
      icon: Eye,
      name: "Visibility",
      value: `${visibility} km`,
    },
  ];

  return (
    <div className="flex items-center justify-around gap-3 mt-8 w-full">
      {details.map((item, index) => {
        const Icon = item.icon;

        return (
          <div
            key={index}
            className="flex flex-col items-center gap-2 text-white"
          >
            {/* Icon with hover name */}
            <div className="relative group cursor-pointer">
              <Icon
                size={27}
                strokeWidth={1.8}
                className="text-white/90 transition-transform duration-300 group-hover:scale-125"
              />

              <span
                className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3
                whitespace-nowrap rounded-lg bg-slate-900 px-3 py-1.5
                text-xs text-white opacity-0 invisible
                group-hover:opacity-100 group-hover:visible
                transition-all duration-200"
              >
                {item.name}
              </span>
            </div>

            {/* Value from server */}
            <p className="text-sm font-semibold">{item.value}</p>
          </div>
        );
      })}
    </div>
  );
};

export default Bottom;
