import { motion } from "framer-motion";

export function SectionDivider() {
  return (
    <div className="flex items-center justify-center gap-4 py-8">
      <span className="h-px w-16 bg-linen-200" />
      <svg
        viewBox="0 0 24 24"
        className="h-5 w-5 text-sage-300"
        fill="currentColor"
      >
        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
      </svg>
      <span className="h-px w-16 bg-linen-200" />
    </div>
  );
}

export function LeafDecoration({ className }: { className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, rotate: -10 }}
      whileInView={{ opacity: 0.4, rotate: 0 }}
      transition={{ duration: 2, ease: "easeOut" }}
    >
      <svg viewBox="0 0 100 100" fill="none" className="h-full w-full text-sage-200">
        <path
          d="M50 90C50 90 20 60 20 30C20 15 35 5 50 5C65 5 80 15 80 30C80 60 50 90 50 90Z"
          stroke="currentColor"
          strokeWidth="1"
          fill="currentColor"
          fillOpacity="0.1"
        />
        <path
          d="M50 90V5"
          stroke="currentColor"
          strokeWidth="1"
          strokeLinecap="round"
        />
        <path
          d="M50 70C50 70 30 55 30 40M50 50C50 50 70 35 70 20"
          stroke="currentColor"
          strokeWidth="1"
          strokeLinecap="round"
        />
      </svg>
    </motion.div>
  );
}

export function FlowerDecoration({ className }: { className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 0.3, scale: 1 }}
      transition={{ duration: 1.5, ease: "easeOut" }}
    >
      <svg viewBox="0 0 100 100" fill="none" className="h-full w-full text-sage-300">
        <circle cx="50" cy="50" r="8" fill="currentColor" fillOpacity="0.2" />
        {[0, 60, 120, 180, 240, 300].map((angle) => (
          <path
            key={angle}
            d="M50 42C50 42 60 20 50 5C40 20 50 42 50 42Z"
            fill="currentColor"
            fillOpacity="0.1"
            stroke="currentColor"
            strokeWidth="0.5"
            transform={`rotate(${angle} 50 50)`}
          />
        ))}
      </svg>
    </motion.div>
  );
}
