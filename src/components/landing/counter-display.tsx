"use client";

import { useEffect, useState } from "react";
import { motion, useSpring, useTransform } from "framer-motion";
import { subscribeToCounter } from "@/lib/firebase/realtime-db";

export function CounterDisplay() {
  const [count, setCount] = useState(0);
  const spring = useSpring(0, { stiffness: 100, damping: 30 });
  const display = useTransform(spring, (value) =>
    Math.floor(value).toLocaleString()
  );

  useEffect(() => {
    const unsubscribe = subscribeToCounter((newCount) => {
      setCount(newCount);
      spring.set(newCount);
    });

    return () => unsubscribe();
  }, [spring]);

  return (
    <div className="text-center">
      <motion.span className="text-5xl font-bold text-zinc-900 dark:text-white">
        {display}
      </motion.span>
      <p className="mt-2 text-lg text-zinc-600 dark:text-zinc-400">
        resumes created and counting
      </p>
    </div>
  );
}
