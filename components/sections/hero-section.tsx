"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export default function HeroSection() {
  return (
    <section className="min-h-screen flex items-center justify-center px-4 pt-20 bg-gradient-to-b from-background via-background to-card/30">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-balance">AI-Powered Career Growth</h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 text-balance">Build. Prepare. Get Hired.</p>
          <p className="text-lg text-muted-foreground mb-12 max-w-2xl mx-auto text-balance">
            Your personal AI career assistant that helps you craft winning resumes, ace interviews, and land your dream
            job.
          </p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            <Button size="lg" className="bg-primary hover:bg-primary/90">
              Try Resume Builder
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-primary text-primary hover:bg-primary/10 bg-transparent"
            >
              Explore Jobs
            </Button>
          </motion.div>
        </motion.div>

        {/* Decorative Element */}
        <motion.div
          className="mt-20 relative h-64 md:h-96"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.15 }}
          transition={{ delay: 0.5, duration: 1 }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-primary via-accent to-primary/50 blur-3xl" />
        </motion.div>
      </div>
    </section>
  )
}
