import express from "express";

const weather = express();

weather.post("/", async (req, res) => {
  const data = req.body;
  if (0 < data.temperature > 35) {
    return res.json({
      safe: false,
      message: "The temperature is not for hike!",
    });
  }
  if (data.windSpeed > 50) {
    return res.json({
      safe: false,
      message: "Too windy to hike!",
    });
  }
  return res.json({
    safe: true,
    message: "All conditions are good for hiking!",
  });
});

export default weather;
