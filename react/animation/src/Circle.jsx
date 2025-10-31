import { motion } from "motion/react";

const Circle = () => {
  const container = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 1,
        staggerChildren: 0.6,
      },
    },
  };

  const line = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <motion.div
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      style={{
        color: "white",
        fontSize: "40px",
        fontWeight: "700",
        lineHeight: "1.6em",
      }}
    >
      <motion.div variants={line}>브라질 이파네마 농장의 언덕에는</motion.div>
      <motion.div variants={line}>지난 10년간 같은 자리에 줄곧</motion.div>
      <motion.div variants={line}>카페베네 팻말이 꽂혀있었습니다</motion.div>
    </motion.div>
  );
};

export default Circle;
