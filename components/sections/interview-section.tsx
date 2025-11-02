"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Mic, MessageSquare, Send } from "lucide-react"

export default function InterviewSection() {
  const [selectedMode, setSelectedMode] = useState<"text" | "voice" | null>(null)
  const [userResponse, setUserResponse] = useState("")
  const [feedback, setFeedback] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0)

  const questions = [
    "Tell us about a challenging project you've worked on.",
    "How do you handle conflicts with team members?",
    "What are your strengths and weaknesses?",
    "Why do you want to work for our company?",
    "Describe your leadership style.",
  ]

  const handleStartPractice = (mode: "text" | "voice") => {
    setSelectedMode(mode)
    setUserResponse("")
    setFeedback("")
    setCurrentQuestionIdx(0)
  }

  const handleSubmitResponse = async () => {
    if (!userResponse.trim()) {
      alert("Please provide a response")
      return
    }

    setIsLoading(true)

    // Simulate AI evaluation
    await new Promise((resolve) => setTimeout(resolve, 1200))

    const feedbackTexts = [
      "Great response! You provided specific examples. Consider adding more metrics or impact details.",
      "Good structure. Try to be more concise while maintaining all key points.",
      "Strong answer with good self-awareness. Work on your delivery pace.",
      "Excellent enthusiasm! Provide more concrete examples to strengthen your answer.",
      "Well-articulated. Consider discussing how your style adapts to different situations.",
    ]

    setFeedback(feedbackTexts[currentQuestionIdx])
    setIsLoading(false)
  }

  const handleNextQuestion = () => {
    if (currentQuestionIdx < questions.length - 1) {
      setCurrentQuestionIdx(currentQuestionIdx + 1)
      setUserResponse("")
      setFeedback("")
    } else {
      alert("Interview practice completed! Great work!")
      setSelectedMode(null)
    }
  }

  if (selectedMode) {
    return (
      <section className="py-20 px-4">
        <div className="max-w-2xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
            <Button onClick={() => setSelectedMode(null)} variant="outline" className="mb-4 bg-transparent">
              Back to Practice Modes
            </Button>

            <Card className="bg-card border-border p-8">
              <div className="mb-6">
                <p className="text-sm text-muted-foreground mb-2">
                  Question {currentQuestionIdx + 1} of {questions.length}
                </p>
                <h3 className="text-2xl font-bold">{questions[currentQuestionIdx]}</h3>
              </div>

              <div className="mb-6">
                {selectedMode === "text" ? (
                  <textarea
                    value={userResponse}
                    onChange={(e) => setUserResponse(e.target.value)}
                    placeholder="Type your response here..."
                    rows={5}
                    className="w-full px-4 py-2 bg-background border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                ) : (
                  <div className="p-8 bg-background rounded-lg border border-border text-center">
                    <Mic className="w-12 h-12 text-primary mx-auto mb-4 animate-pulse" />
                    <p className="text-muted-foreground">Voice mode recording...</p>
                    <textarea
                      value={userResponse}
                      onChange={(e) => setUserResponse(e.target.value)}
                      placeholder="Or type your response here..."
                      rows={3}
                      className="w-full px-4 py-2 bg-card border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary mt-4"
                    />
                  </div>
                )}
              </div>

              {!feedback && (
                <Button
                  onClick={handleSubmitResponse}
                  disabled={isLoading}
                  className="w-full bg-primary hover:bg-primary/90"
                >
                  <Send className="w-4 h-4 mr-2" />
                  {isLoading ? "Analyzing..." : "Get Feedback"}
                </Button>
              )}

              {feedback && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
                  <div className="p-4 bg-primary/10 border border-primary/20 rounded-lg">
                    <h4 className="font-semibold mb-2 text-primary">AI Feedback</h4>
                    <p className="text-sm">{feedback}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <Button
                      onClick={() => {
                        setUserResponse("")
                        setFeedback("")
                      }}
                      variant="outline"
                      className="bg-transparent"
                    >
                      Retry Question
                    </Button>
                    <Button onClick={handleNextQuestion} className="bg-primary hover:bg-primary/90">
                      {currentQuestionIdx === questions.length - 1 ? "Finish" : "Next Question"}
                    </Button>
                  </div>
                </motion.div>
              )}
            </Card>
          </motion.div>
        </div>
      </section>
    )
  }

  return (
    <section className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <Mic className="inline-block w-8 h-8 text-primary mr-3" />
            Practice with AI
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Anytime, anywhere. Choose text or voice mode and get instant feedback on your interview responses.
          </p>
        </motion.div>

        <motion.div
          className="grid md:grid-cols-2 gap-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          {[
            {
              title: "Text Mode",
              icon: MessageSquare,
              desc: "Practice with typed responses and get detailed feedback",
            },
            {
              title: "Voice Mode",
              icon: Mic,
              desc: "Record audio responses and receive performance analysis",
            },
          ].map((mode) => (
            <motion.div key={mode.title} whileHover={{ y: -5 }} transition={{ duration: 0.3 }}>
              <Card className="bg-card border-border p-8 hover:border-primary/50 transition h-full flex flex-col">
                <mode.icon className="w-10 h-10 text-primary mb-4" />
                <h3 className="text-xl font-bold mb-2">{mode.title}</h3>
                <p className="text-muted-foreground mb-6">{mode.desc}</p>

                <div className="space-y-3 mb-6 flex-1">
                  <div className="p-3 bg-background rounded border border-border">
                    <p className="text-sm font-medium">Q: Tell us about a challenging project</p>
                  </div>
                  <div className="p-3 bg-primary/10 rounded border border-primary/20">
                    <p className="text-sm">A: I led a team to...</p>
                  </div>
                </div>

                <Button
                  onClick={() => handleStartPractice(mode.title === "Text Mode" ? "text" : "voice")}
                  variant="outline"
                  className="w-full bg-transparent"
                >
                  Start Practice
                </Button>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
