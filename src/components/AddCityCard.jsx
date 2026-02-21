import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const AddCityCard = ({ setCity }) => {
  const [newCity, setNewCity] = useState("");

  const handleAddCity = () => {
    if (newCity.trim()) {
      setCity(newCity);
      setNewCity("");
    }
  };

  return (
    <motion.div
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <Card className="shadow-md">
        <CardHeader>
          <h3 className="font-semibold">Add City</h3>
        </CardHeader>
        <CardContent className="flex flex-col gap-2">
          <Input
            type="text"
            placeholder="Enter city"
            value={newCity}
            onChange={(e) => setNewCity(e.target.value)}
          />
          <Button
            onClick={handleAddCity}
            className="bg-green-500 text-white hover:bg-green-600"
          >
            Add
          </Button>
        </CardContent>
      </Card>
    </motion.div>
  );
}
export default AddCityCard