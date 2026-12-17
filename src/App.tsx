import { motion } from "motion/react";

export default function App() {
  return (
    <motion.div
     
      animate={{}}
      whileHover={{
        scale: 1.1,
        y: 10,
        rotate: 5,
        
      }}
      whileTap={{
        scale: 0.9,
      rotate: 0,
      }}
      transition={{
        type: "spring",
        stiffness: 300,
        damping: 15,
        mass: 1,
  
      }}
      style={{
        width: 100,
        height: 100,
        margin: 80,
        backgroundColor: "#6366f1",
        borderRadius: 10,
      }}
    />
  );
}
