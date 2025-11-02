"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Zap } from "lucide-react"

export default function Navigation() {
  return (
    <motion.nav
      className="fixed top-0 w-full bg-background/80 backdrop-blur-md border-b border-border z-50"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
            <Zap className="w-6 h-6 text-primary-foreground" />
          </div>
          <span className="text-xl font-bold text-text-balance">CareerPilot</span>
        </div>

        <div className="hidden md:flex gap-8">
          <a href="#features" className="text-sm hover:text-primary transition">
            Features
          </a>
          <a href="#pricing" className="text-sm hover:text-primary transition">
            Pricing
          </a>
          <a href="#contact" className="text-sm hover:text-primary transition">
            Contact
          </a>
        </div>

        <Button className="bg-primary hover:bg-primary/90">Try Now</Button>
      </div>
    </motion.nav>
  )
}
