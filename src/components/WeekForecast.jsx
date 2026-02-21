import { useEffect } from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";

const WeekForecast= ({ city, weeklyData, setWeeklyData })=> {
  useEffect(() => {
    const fetchWeekly = async () => {
      try {
        const res = await fetch(
          `https://api.openweathermap.org/data/2.5/forecast/daily?q=${city}&cnt=7&appid=YOUR_API_KEY&units=metric`
        );
        const data = await res.json();
        setWeeklyData(data.list || []);
      } catch (err) {
        console.log(err);
      }
    };
    fetchWeekly();
  }, [city]);

  return (
    <div className="flex gap-4 mb-6 overflow-x-auto">
      {weeklyData.map((day, idx) => (
        <motion.div
          key={idx}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: idx * 0.1, duration: 0.5 }}
        >
          <Card className="text-center p-4 bg-white shadow-md">
            <CardContent>
              <p>
                {new Date(day.dt * 1000).toLocaleDateString("en-US", {
                  weekday: "short",
                })}
              </p>
              <img
                src={`http://openweathermap.org/img/wn/${day.weather[0].icon}.png`}
                alt={day.weather[0].main}
                className="mx-auto"
              />
              <p>{Math.round(day.temp.day)}°C</p>
            </CardContent>
          </Card>
        </motion.div>
      ))}
    </div>
  );
}
export default WeekForecast