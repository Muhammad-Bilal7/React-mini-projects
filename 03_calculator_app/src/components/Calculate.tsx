
type Calculation = {
  value: string;
};

const Calculate = ({ value }: Calculation): string => {
  try {
    const expression = value.replace(/\s/g, "");

    if (!expression) {
      return "0";
    }

    // Only allow calculator characters
    if (!/^[0-9+\-*/().]+$/.test(expression)) {
      return "Error";
    }

    let index = 0;

    // Parse addition and subtraction
    const parseExpression = (): number => {
      let result = parseTerm();

      while (index < expression.length) {
        const operator = expression[index];

        if (operator === "+") {
          index++;
          result += parseTerm();
        } else if (operator === "-") {
          index++;
          result -= parseTerm();
        } else {
          break;
        }
      }

      return result;
    };

    // Parse multiplication and division
    const parseTerm = (): number => {
      let result = parseUnary();

      while (index < expression.length) {
        const operator = expression[index];

        if (operator === "*") {
          index++;
          result *= parseUnary();
        } else if (operator === "/") {
          index++;

          const divisor = parseUnary();

          if (divisor === 0) {
            throw new Error("Division by zero");
          }

          result /= divisor;
        } else {
          break;
        }
      }

      return result;
    };

    // Handle positive and negative numbers
    const parseUnary = (): number => {
      if (expression[index] === "+") {
        index++;
        return parseUnary();
      }

      if (expression[index] === "-") {
        index++;
        return -parseUnary();
      }

      return parsePrimary();
    };

    // Handle numbers and parentheses
    const parsePrimary = (): number => {
      if (expression[index] === "(") {
        index++;

        const result = parseExpression();

        if (expression[index] !== ")") {
          throw new Error("Missing closing parenthesis");
        }

        index++;
        return result;
      }

      const remaining = expression.slice(index);

      const match = remaining.match(
        /^(?:\d+\.?\d*|\.\d+)/
      );

      if (!match) {
        throw new Error("Invalid number");
      }

      index += match[0].length;

      const number = Number(match[0]);

      if (!Number.isFinite(number)) {
        throw new Error("Invalid number");
      }

      return number;
    };

    const result = parseExpression();

    // Make sure the entire expression was processed
    if (index !== expression.length) {
      throw new Error("Invalid expression");
    }

    if (!Number.isFinite(result)) {
      throw new Error("Result is too large");
    }

    // Reduce floating-point precision errors
    const rounded = Number(result.toPrecision(12));

    return String(rounded);
  } catch {
    return "Error";
  }
};

export default Calculate;
