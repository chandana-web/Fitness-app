import axios from "axios";

const API_KEY = import.meta.env.VITE_USDA_API_KEY;

const usda = axios.create({
  baseURL: "https://api.nal.usda.gov/fdc/v1",
});

const pieceConversions = {
  egg: 100,
  banana: 118,
  apple: 182,
};

const getNutrientValue = (nutrients, nutrientNumber) => {
  const nutrient = nutrients.find(
    (n) => n.nutrientId === nutrientNumber
  );
  return Math.round(nutrient?.value || 0);
};

/**
 * Looks up nutrition for a single structured item, e.g. { quantity: 150, unit: 'gm', food: 'chicken breast' }.
 * Returns one normalized result, or null if nothing matched on USDA's side.
 */
export async function fetchNutritionForItem(item) {
  const { data } = await usda.get("/foods/search", {
    params: {
      query: item.food,
      api_key: API_KEY,
      pageSize: 10,
    },
  });

  const food = data.foods?.find((f) =>
    f.description.toLowerCase().includes(item.food.toLowerCase())
  );

  if (!food) return null;

  // USDA values are per 100g
  let multiplier = 1;

  if (item.unit === "gm" || item.unit === "g" || item.unit === "ml") {
    multiplier = item.quantity / 100;
  } else if (item.unit === "kg" || item.unit === "l") {
    multiplier = (item.quantity * 1000) / 100;
  } else if (item.unit === "piece") {
    const grams = pieceConversions[item.food];
    if (grams) {
      multiplier = (item.quantity * grams) / 100;
    }
  }

  return {
    name: food.description,
    calories: Math.round(getNutrientValue(food.foodNutrients, 1008) * multiplier),
    protein: Math.round(getNutrientValue(food.foodNutrients, 1003) * multiplier),
    carbs: Math.round(getNutrientValue(food.foodNutrients, 1005) * multiplier),
    fat: Math.round(getNutrientValue(food.foodNutrients, 1004) * multiplier),
    servingQty: item.quantity,
    servingUnit: item.unit,
  };
}