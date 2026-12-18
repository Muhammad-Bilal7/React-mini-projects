
import  { useEffect, useState } from "react";

const Top = () => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const hours = time.getHours() % 12 || 12;
  const mins = String(time.getMinutes()).padStart(2, "0");
  const ampm = time.getHours() >= 12 ? "PM" : "AM";

  return (
    <div>
      <p className="font-bold text-xl">Current Weather</p>

      <p className="text-sm">
        {hours}:{mins} {ampm}
      </p>
    </div>
  );
};

export default Top;
