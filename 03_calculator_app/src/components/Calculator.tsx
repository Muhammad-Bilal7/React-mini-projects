
import { useEffect, useState, useCallback } from "react";
import AllButton from "./AllButton";
import Screen from "./Screen";
import Calculate from "./Calculate";

const Calculator = () => {
  const [value, setValue] = useState("0");
  const [justCalculated, setJustCalculated] = useState(false);

  const handleButtonClick = useCallback((buttonValue: string) => {
    if (buttonValue === "C") {
      setValue("0");
      setJustCalculated(false);
      return;
    }

    if (buttonValue === "DEL") {
      setValue((prev) =>
        prev === "Error" || prev.length <= 1
          ? "0"
          : prev.slice(0, -1)
      );

      setJustCalculated(false);
      return;
    }

    if (buttonValue === "=") {
      setValue((prev) => Calculate({ value: prev }));
      setJustCalculated(true);
      return;
    }

    setValue((prev) => {
      if (prev === "Error") {
        return /[0-9.(]/.test(buttonValue) ? buttonValue : "0";
      }

      if (justCalculated) {
        if (["+", "-", "*", "/"].includes(buttonValue)) {
          return prev + buttonValue;
        }

        return buttonValue === "." ? "0." : buttonValue;
      }

      if (prev === "0" && buttonValue !== ".") {
        return buttonValue;
      }

      return prev + buttonValue;
    });

    setJustCalculated(false);
  }, [justCalculated]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (
        event.target instanceof HTMLElement &&
        (event.target.isContentEditable ||
          ["INPUT", "TEXTAREA", "SELECT"].includes(event.target.tagName))
      ) {
        return;
      }

      const key = event.key;

      if (/^[0-9]$/.test(key) || ["+", "-", "*", "/", "(", ")", "."].includes(key)) {
        handleButtonClick(key);
      } else if (key === "Enter" || key === "=") {
        handleButtonClick("=");
      } else if (key === "Backspace") {
        handleButtonClick("DEL");
      } else if (key === "Escape" || key === "Delete") {
        handleButtonClick("C");
      } else {
        return;
      }

      event.preventDefault();
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleButtonClick]);

  return (
    <main className="min-h-screen w-full flex items-center justify-center bg-[#171717] p-4">
      <div className="w-full max-w-85  rounded-2xl bg-[#242424] p-4 shadow-xl sm:p-5">
        <p className="mb-3 text-xs font-semibold tracking-[0.25em] text-gray-400">
          CALCULATOR
        </p>

        <Screen value={value} />

        <AllButton onButtonClick={handleButtonClick} />
      </div>
    </main>
  );
};

export default Calculator;
