import { useSpring } from "motion/react";
import { motion } from "motion/react";

const Car = () => {
  return (
    <motion.div
      initial={{ x: 0, y: 200 }}
      animate={{
        x: [200, 400, 600, 800, 1000, 1200, 1400],
        y: [400, 200, 400, 200, 400, 200, 400],
        transition: {
          duration: 5,
        },
      }}
      style={{ fontSize: "60px" }}
    >
      🚀
    </motion.div>
  );
};

export default Car;
