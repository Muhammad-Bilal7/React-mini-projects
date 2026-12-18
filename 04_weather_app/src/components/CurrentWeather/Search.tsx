
import { useEffect, useRef, useState } from "react";
import axios from "axios";
import { Search as SearchIcon, MapPin } from "lucide-react";

interface SearchProps {
  onSearch: (city: string) => void;
  loading: boolean;
}

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

interface City {
  id: number;
  name: string;
  region: string;
  country: string;
}

const Search = ({ onSearch, loading }: SearchProps) => {
  const [city, setCity] = useState("");
  const [suggestions, setSuggestions] = useState<City[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);

  const wrapperRef = useRef<HTMLDivElement>(null);

  // Fetch city suggestions
  useEffect(() => {
    if (city.trim().length < 2) {
      setSuggestions([]);
      setShowSuggestions(false);
      return;
    }

    let active = true;

    const timer = setTimeout(async () => {
      try {
        const response = await axios.get(
          "https://api.weatherapi.com/v1/search.json",
          {
            params: {
              key: API_KEY,
              q: city.trim(),
            },
          }
        );

        if (active) {
          setSuggestions(response.data);
          setShowSuggestions(true);
          setActiveIndex(-1);
        }
      } catch {
        if (active) {
          setSuggestions([]);
          setShowSuggestions(false);
        }
      }
    }, 350);

    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [city]);

  // Select city
  const selectCity = (selectedCity: City) => {
    const cityName = `${selectedCity.name}, ${selectedCity.country}`;

    setCity("");
    setSuggestions([]);
    setShowSuggestions(false);
    setActiveIndex(-1);

    onSearch(cityName);
  };

  // Handle keyboard navigation
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown" && suggestions.length > 0) {
      e.preventDefault();
      setShowSuggestions(true);

      setActiveIndex((prev) =>
        prev < suggestions.length - 1 ? prev + 1 : 0
      );
    }

    else if (e.key === "ArrowUp" && suggestions.length > 0) {
      e.preventDefault();

      setActiveIndex((prev) =>
        prev > 0 ? prev - 1 : suggestions.length - 1
      );
    }

    else if (e.key === "Enter") {
      if (activeIndex >= 0 && suggestions[activeIndex]) {
        e.preventDefault();
        selectCity(suggestions[activeIndex]);
      }
      // Otherwise the form submits normally
    }

    else if (e.key === "Escape") {
      setShowSuggestions(false);
      setActiveIndex(-1);
    }
  };

  // Search manually using Enter or button
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!city.trim() || loading) return;

    onSearch(city.trim());

    setCity("");
    setSuggestions([]);
    setShowSuggestions(false);
    setActiveIndex(-1);
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(e.target as Node)
      ) {
        setShowSuggestions(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div ref={wrapperRef} className="relative w-full">

      <form
        onSubmit={handleSubmit}
        className="flex items-center gap-2 rounded-full
        bg-white/20 border border-white/30 px-4 py-2"
      >
        <input
          type="text"
          value={city}
          onChange={(e) => {
            setCity(e.target.value);
            setActiveIndex(-1);
          }}
          onKeyDown={handleKeyDown}
          onFocus={() => {
            if (suggestions.length > 0) {
              setShowSuggestions(true);
            }
          }}
          placeholder="Search your city..."
          autoComplete="off"
          className="min-w-0 flex-1 bg-transparent
          text-white placeholder:text-white/60
          outline-none py-1"
        />

        <button
          type="submit"
          disabled={loading || !city.trim()}
          className="text-white disabled:opacity-40"
        >
          <SearchIcon size={22} />
        </button>
      </form>

      {/* City Suggestions */}
      {showSuggestions && suggestions.length > 0 && (
        <div className="absolute top-full left-0 mt-2 w-full
        rounded-xl bg-white shadow-xl overflow-hidden z-50">

          {suggestions.map((item, index) => (
            <button
              type="button"
              key={item.id}
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => selectCity(item)}
              className={`flex items-center gap-3 w-full
              text-left px-4 py-3 transition-colors
              ${
                activeIndex === index
                  ? "bg-blue-100"
                  : "hover:bg-blue-50"
              }`}
            >
              <MapPin size={18} className="text-blue-500" />

              <div>
                <p className="font-semibold text-sm text-slate-800">
                  {item.name}
                </p>

                <p className="text-xs text-slate-500">
                  {item.region}, {item.country}
                </p>
              </div>
            </button>
          ))}

        </div>
      )}

    </div>
  );
};

export default Search;
