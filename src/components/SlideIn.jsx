import { motion } from 'motion/react'

function SlideIn({ children, className, tag = 'div', ...rest }) {
  const MotionTag = motion[tag]
  return (
    <MotionTag
      initial={{ opacity: 0, x: -50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={className}
      {...rest}
    >
      {children}
    </MotionTag>
  )
}

export default SlideIn
