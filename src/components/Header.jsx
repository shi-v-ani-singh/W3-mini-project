import { motion } from "framer-motion";
import { Input } from "@/components/ui/input";
import {Search} from 'lucide-react'

const Header=({ city, setCity,onSearch }) =>{
  return (
    <motion.div
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="flex justify-between items-center mb-6"
    >
      <div>
        <h1 className="text-2xl font-bold">Weather Forecast</h1>
        <p className="text-gray-600">{new Date().toDateString()}</p>
      </div>

        <div className="flex gap-2 items-center  overflow-hidden">
        <Input
          type="text"
          placeholder="Search city"
          className="px-4 py-2 w-48"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") onSearch(city); // search on Enter key
          }}
        />
        <button
          onClick={() => onSearch(city)} // search on click
          className="p-2 hover:bg-gray-100 transition-colors"
        >
          <Search />
        </button>
      </div>
    </motion.div>
  );
}
export default Header