"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Check } from "lucide-react"

export default function PricingSection() {
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null)
  const [subscriptions, setSubscriptions] = useState<Set<string>>(new Set())

  const tiers = [
    {
      id: "free",
      name: "Free",
      price: "$0",
      description: "Get started with basic features",
      features: ["1 Resume Generation", "5 Interview Practice Sessions", "Job Board Access", "Community Support"],
      cta: "Start Free",
    },
    {
      id: "pro",
      name: "Pro",
      price: "$19",
      period: "/month",
      description: "For serious job seekers",
      features: [
        "Unlimited Resumes",
        "Unlimited Interview Practice",
        "Priority Job Matches",
        "Resume Reviews by Experts",
        "Email Support",
      ],
      cta: "Subscribe Now",
      highlight: true,
    },
    {
      id: "premium",
      name: "Premium",
      price: "$49",
      period: "/month",
      description: "Complete career transformation",
      features: [
        "Everything in Pro",
        "1-on-1 Career Coaching",
        "Interview Coaching Sessions",
        "LinkedIn Profile Optimization",
        "Priority Support",
      ],
      cta: "Subscribe Now",
    },
  ]

  const handleSubscribe = (planId: string) => {
    const newSubs = new Set(subscriptions)
    if (newSubs.has(planId)) {
      newSubs.delete(planId)
    } else {
      // Clear other subscriptions
      newSubs.clear()
      newSubs.add(planId)
    }
    setSubscriptions(newSubs)
    setSelectedPlan(planId)
  }

  return (
    <section id="pricing" className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Simple, Transparent Pricing</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Choose the plan that fits your career goals.
          </p>
        </motion.div>

        <motion.div
          className="grid md:grid-cols-3 gap-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          {tiers.map((tier) => (
            <motion.div
              key={tier.id}
              whileHover={{ y: -10 }}
              transition={{ duration: 0.3 }}
              className={tier.highlight ? "md:scale-105" : ""}
            >
              <Card
                className={`p-8 h-full flex flex-col transition-all ${
                  tier.highlight ? "bg-primary/10 border-primary/50" : "bg-card border-border"
                } ${subscriptions.has(tier.id) ? "ring-2 ring-primary" : "hover:border-primary/50"}`}
              >
                <h3 className="text-2xl font-bold mb-2">{tier.name}</h3>
                <div className="mb-2">
                  <span className="text-4xl font-bold">{tier.price}</span>
                  {tier.period && <span className="text-muted-foreground">{tier.period}</span>}
                </div>
                <p className="text-muted-foreground text-sm mb-6">{tier.description}</p>

                <div className="space-y-3 mb-8 flex-1">
                  {tier.features.map((feature) => (
                    <div key={feature} className="flex items-center gap-3">
                      <Check className="w-5 h-5 text-primary flex-shrink-0" />
                      <span className="text-sm">{feature}</span>
                    </div>
                  ))}
                </div>

                <Button
                  onClick={() => handleSubscribe(tier.id)}
                  className={`w-full transition-all ${
                    subscriptions.has(tier.id)
                      ? "bg-green-600 hover:bg-green-600/90"
                      : tier.highlight
                        ? "bg-primary hover:bg-primary/90"
                        : "bg-card border border-border hover:bg-background"
                  }`}
                >
                  {subscriptions.has(tier.id) ? "Plan Selected" : tier.cta}
                </Button>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {selectedPlan && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-12 p-6 bg-primary/10 border border-primary/20 rounded-lg text-center"
          >
            <p className="text-foreground">
              Great choice! You've selected the{" "}
              <span className="font-bold">{tiers.find((t) => t.id === selectedPlan)?.name}</span> plan.
            </p>
            <p className="text-sm text-muted-foreground mt-2">Proceed to payment to complete your subscription.</p>
          </motion.div>
        )}
      </div>
    </section>
  )
}
