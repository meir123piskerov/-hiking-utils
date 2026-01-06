export default function caloriesBurned(weightInKg, distanceInKm) {
  if (typeof weightInKg === "string" || typeof distanceInKm === "string") {
    throw "invalid input";
  }
  if (weightInKg <= 0) {
    throw "weigh cant be 0 or below";
  }
  return weightInKg * distanceInKm * 1.036;
}
