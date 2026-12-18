import weatherBg from "./assets/weather-bg.png";
import CurrentWeather from "./components/CurrentWeather/CurrentWeather";

function App() {
  return (
    <div
      className="min-h-screen w-full bg-cover bg-center bg-no-repeat bg-fixed p-5"
      style={{ backgroundImage: `url(${weatherBg})` }}
    >
      <CurrentWeather />
    </div>
  );
}

export default App;
