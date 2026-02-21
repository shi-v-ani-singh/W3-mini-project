import { motion } from "framer-motion";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const CTA = () => {
  return (
    <motion.div
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <Card className="mb-4 shadow-md bg-blue-50">
        <CardHeader>
          <h3 className="font-semibold">Stay Updated!</h3>
        </CardHeader>
        <CardContent className="flex flex-col gap-2">
          <p className="text-gray-700 text-sm">
            Subscribe to get daily weather updates.
          </p>
          <Button className="bg-blue-500 text-white hover:bg-blue-600">
            Subscribe
          </Button>
        </CardContent>
      </Card>
    </motion.div>
  );
}
export default CTA