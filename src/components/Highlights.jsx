import { motion } from "framer-motion";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

const Highlights = ({ data })=> {
  const sunrise = new Date(data.sys.sunrise * 1000).toLocaleTimeString();
  const sunset = new Date(data.sys.sunset * 1000).toLocaleTimeString();

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Card className="bg-white shadow-md mb-6">
        <CardHeader>
          <h3 className="font-semibold">Highlights</h3>
        </CardHeader>
        <CardContent>
          <p>Sunrise: {sunrise}</p>
          <p>Sunset: {sunset}</p>
          <p>Temp: {Math.round(data.main.temp)}°C</p>
          <p>Humidity: {data.main.humidity}%</p>
        </CardContent>
      </Card>
    </motion.div>
  );
}
export default Highlights
