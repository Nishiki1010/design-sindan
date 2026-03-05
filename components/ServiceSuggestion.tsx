"use client";

import { motion } from "framer-motion";

type Service = {
  name: string;
  description: string;
  priceRange: string;
};

type Props = {
  services: Service[];
};

export default function ServiceSuggestion({ services }: Props) {
  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-primary-dark">
        おすすめのサービス
      </h3>
      <div className="grid gap-3">
        {services.map((service, i) => (
          <motion.div
            key={service.name}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-surface rounded-xl p-5 border border-gray-100"
          >
            <div className="flex justify-between items-start">
              <div>
                <h4 className="font-semibold text-primary-dark">
                  {service.name}
                </h4>
                <p className="text-sm text-gray-500 mt-1">
                  {service.description}
                </p>
              </div>
              <span className="text-sm font-medium text-accent whitespace-nowrap ml-4">
                {service.priceRange}
              </span>
            </div>
          </motion.div>
        ))}
      </div>

      <a
        href="https://example.com/contact"
        target="_blank"
        rel="noopener noreferrer"
        className="block w-full text-center bg-accent text-white py-3.5 rounded-xl font-semibold hover:bg-accent-light transition-colors mt-4"
      >
        無料相談を予約する
      </a>
    </div>
  );
}
