"use client";

import React from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import { X } from "lucide-react";
import { MAIN_NAV_LINKS } from "@/lib/constants";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  pathname: string;
}

export default function MobileMenu({
  isOpen,
  onClose,
  pathname,
}: MobileMenuProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="lg:hidden bg-white/95 backdrop-blur-2xl border-t border-gray-100 px-6 py-6 shadow-xl overflow-hidden"
        >
          <div className="flex flex-col gap-4">
            {MAIN_NAV_LINKS.map((item) => {
              const isActive =
                (item.href === "/" && pathname === "/") ||
                (item.href !== "/" && pathname.startsWith(item.href));
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={onClose}
                  className={`text-lg font-semibold py-2 border-b border-gray-100 flex items-center justify-between ${
                    isActive ? "text-blue-600" : "text-slate-800"
                  }`}
                >
                  <span>{item.name}</span>
                  <span className="text-xs text-gray-400">→</span>
                </Link>
              );
            })}

            <div className="pt-4 flex flex-col gap-3">
              <Link
                href="/contact"
                onClick={onClose}
                className="btn-primary-luxury w-full text-center py-3 rounded-xl"
              >
                <span>Start Your Project</span>
              </Link>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
