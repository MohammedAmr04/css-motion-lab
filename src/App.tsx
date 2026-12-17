import { motion } from "motion/react";

export default function App() {
  return (
    <motion.div
      initial={{ y: 200, scale: 0.8, opacity: 0 }}
      animate={{ y: 0, scale: 1, opacity: 1 }}
      transition={{
        type: "tween",
        duration: 2,
        ease:"linear"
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
