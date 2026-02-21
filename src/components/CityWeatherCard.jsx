import { motion } from "framer-motion";
import { Card, CardHeader, CardContent } from "@/components/ui/card";

const CityWeatherCard =({ data }) => {
  const temp = Math.round(data.main.temp);
  const weather = data.weather[0].main;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Card className="mb-6 bg-yellow-100 shadow-lg">
        <CardHeader>
          <h2 className="text-xl font-semibold">
            {data.name}, {data.sys.country}
          </h2>
          <p>{weather}</p>
        </CardHeader>
        <CardContent className="flex justify-between items-center">
          <p className="text-4xl font-bold">{temp}°C</p>
          <img
            src={`http://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`}
            alt={weather}
          />
        </CardContent>
      </Card>
    </motion.div>
  );
}
export default CityWeatherCard