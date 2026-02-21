import { motion } from "framer-motion";
import { House , ChartLine ,Settings,LogOut } from 'lucide-react';

const Sidebar=() => {
  const buttons = [<House/>, <ChartLine />, <Settings/>, <LogOut/>];

  return (
    <motion.div
      initial={{ x: -50, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="w-20 bg-white shadow-md flex flex-col items-center py-6"
    >
      {buttons.map((icon, idx) => (
        <button
          key={idx}
          className="mb-6 p-2 rounded hover:bg-gray-100 transition-colors"
        >
          {icon}
        </button>
      ))}
    </motion.div>
  );
}
export default Sidebar