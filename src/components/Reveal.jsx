"use client";

import { motion } from "motion/react";

export default function Reveal({ children, delay = 0 }) {
	return (
		<motion.div
			initial={{ opacity: 0, y: 40 }}
			whileInView={{ opacity: 1, y: 0 }}
			viewport={{ once: true, amount: 0.2 }}
			transition={{
				duration: 0.3,
				delay,
				ease: "easeOut",
			}}
		>
			{children}
		</motion.div>
	);
}
