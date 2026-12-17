export function parseFoodInput(input) {

  return input
    .split(",")
    .map(item => {

      const match = item.trim().match(
        /(\d+(\.\d+)?)\s*(gm|g|kg|scoop|piece|pieces)?\s*(.*)/i
      );


      if (!match) return null;


      let food = match[4].trim().toLowerCase();


      // Normalize plural words
      if (food.endsWith("s")) {
        food = food.slice(0, -1);
      }


      return {
        quantity: Number(match[1]),
        unit: match[3] || "piece",
        food
      };

    })
    .filter(Boolean);
}