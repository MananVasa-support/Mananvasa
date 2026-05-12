import React, { useEffect, useState, useRef } from 'react';
import { motion, animate, useInView } from 'framer-motion';

interface CountingNumberProps {
  value: string;
  duration?: number;
  delay?: number;
  className?: string;
}

export default function CountingNumber({ value, duration = 2, delay = 0.5, className = "" }: CountingNumberProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  
  // Extract number and formatting from string (e.g., "4.9 / 5", "100+", "89%", "₹36 Cr")
  const numberMatch = value.match(/[\d.]+/);
  
  if (!numberMatch) {
    return <span className={className}>{value}</span>;
  }

  const targetNumber = parseFloat(numberMatch[0]);
  const prefix = value.split(numberMatch[0])[0] || "";
  const suffix = value.split(numberMatch[0])[1] || "";
  
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    const controls = animate(0, targetNumber, {
      duration,
      ease: "easeOut",
      delay,
      onUpdate: (latest) => setDisplayValue(latest),
    });
    return controls.stop;
  }, [targetNumber, duration, delay, isInView]);

  const formatNumber = (num: number) => {
    if (value.includes(".")) {
      return num.toFixed(1);
    }
    return Math.round(num).toLocaleString();
  };

  return (
    <motion.span
      ref={ref}
      initial={{ scale: 0.8, opacity: 0 }}
      animate={isInView ? { scale: 1, opacity: 1 } : { scale: 0.8, opacity: 0 }}
      transition={{ duration: 0.5, delay, type: "spring", stiffness: 300 }}
      className={`inline-block ${className}`}
    >
      {prefix}{formatNumber(displayValue)}{suffix}
    </motion.span>
  );
}
