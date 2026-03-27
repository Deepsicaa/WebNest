import { motion } from 'framer-motion'

const variants = {
  initial: {
    opacity: 0,
    y: 20,
    filter: 'blur(6px)',
    scale: 0.99,
  },
  animate: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    scale: 1,
    transition: {
      duration: 0.55,
      ease: [0.16, 1, 0.3, 1],
    },
  },
  exit: {
    opacity: 0,
    y: -14,
    filter: 'blur(4px)',
    scale: 0.99,
    transition: {
      duration: 0.28,
      ease: [0.4, 0, 1, 1],
    },
  },
}

export default function PageTransition({ children }) {
  return (
    <motion.div
      variants={variants}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      {children}
    </motion.div>
  )
}
