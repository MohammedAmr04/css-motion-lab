import { motion } from "motion/react";

export default function App() {
  return (
    <motion.div
      initial={{ y: 0, scale: 1, opacity: 1 }}
      animate={{ y: 30, scale: 1, opacity: 1 }}
      transition={{
        // type: "spring",
        // stiffness: 150,
        // damping: 0,
        // mass: 1,
        duration:1.5,
        repeat: Infinity,
        repeatType: "reverse",
        ease:"easeInOut"
      }}
      style={{
        width: 100,
        height: 100,
        margin: 20,
        backgroundColor: "#6366f1",
        borderRadius: 16,
      }}
    />
  );
}
