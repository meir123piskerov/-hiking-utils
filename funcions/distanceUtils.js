export default function kmToMeters(a) {
  if (typeof a === "string") {
    throw "invalid input";
  }
  if (a <= 0) {
    throw "cant be 0 or negative";
  }
  return a * 1000;
}
