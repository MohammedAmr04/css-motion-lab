import { motion } from "motion/react";

export default function App() {
  return (
    <motion.div
     
      animate={{ y: [0,-120,0,0,0], scaleY: [1,1,1,0.65,1] }}
      transition={{
        // type: "spring",
        // stiffness: 150,
        // damping: 0,
        // mass: 1,
        type:"tween",
        times: [0, .4,.8,.9,1],
        duration:1.5,
        repeat: Infinity,
        ease:"easeInOut"
      }}
      style={{
        width: 100,
        transformOrigin: "bottom center",
        height: 100,
        margin: 80,
        backgroundColor: "#6366f1",
        borderRadius: "50%",
      }}
    />
  );
}
