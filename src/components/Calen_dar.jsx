"use client";
import React from "react";
import { motion } from "framer-motion";
import { Calendar } from "@/components/ui/calendar";

const Calen_dar = () => {
  const [date, setDate] = React.useState(null);
  const [mounted, setMounted] = React.useState(false);

  // ensure client-only render
  React.useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <motion.div
      initial={{ x: 20, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <Calendar
        mode="single"
        selected={date}
        onSelect={setDate}
        className="rounded-lg border"
        captionLayout="dropdown"
      />
    </motion.div>
  );
};

export default Calen_dar;
