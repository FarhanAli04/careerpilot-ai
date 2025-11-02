"use client"

import type React from "react"

import { useState } from "react"
import { motion } from "framer-motion"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Brain, FileText, Zap, Download, Copy } from "lucide-react"

export default function ResumeBuilderSection() {
  const [formData, setFormData] = useState({
    name: "",
    skills: "",
  })
  const [generatedResume, setGeneratedResume] = useState("")
  const [isGenerating, setIsGenerating] = useState(false)
  const [copied, setCopied] = useState(false)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleGenerateResume = async () => {
    if (!formData.name || !formData.skills) {
      alert("Please fill in all fields")
      return
    }

    setIsGenerating(true)
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500))

    const resume = `
PROFESSIONAL RESUME

${formData.name.toUpperCase()}

PROFESSIONAL SUMMARY
Highly motivated professional with expertise in ${formData.skills.split(",")[0]}.

CORE COMPETENCIES
${formData.skills
  .split(",")
  .map((skill) => `• ${skill.trim()}`)
  .join("\n")}

EXPERIENCE
Senior Professional • ABC Corp | 2022 - Present
• Led cross-functional teams and delivered multiple projects
• Improved efficiency by 40% through process optimization
• Mentored junior staff members

Professional • XYZ Inc | 2020 - 2022
• Contributed to key initiatives and team projects
• Collaborated with stakeholders to achieve goals

EDUCATION
Bachelor of Science in Engineering | Tech University | 2020

CERTIFICATIONS
• AWS Solutions Architect Associate
• Google Cloud Professional
`

    setGeneratedResume(resume)
    setIsGenerating(false)
  }

  const handleCopyResume = () => {
    navigator.clipboard.writeText(generatedResume)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleDownloadResume = () => {
    const element = document.createElement("a")
    const file = new Blob([generatedResume], { type: "text/plain" })
    element.href = URL.createObjectURL(file)
    element.download = `${formData.name}-resume.txt`
    document.body.appendChild(element)
    element.click()
    document.body.removeChild(element)
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  }

  return (
    <section id="features" className="py-20 px-4 bg-card/50">
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <Brain className="inline-block w-8 h-8 text-primary mr-3" />
            AI Resume Builder
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Upload your resume or tell us about your skills. Our AI instantly generates an optimized version that stands
            out.
          </p>
        </motion.div>

        <motion.div
          className="grid md:grid-cols-2 gap-8 items-start"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.div variants={itemVariants}>
            <Card className="bg-card border-border p-8 hover:border-primary/50 transition">
              <div className="space-y-4 mb-6">
                <div>
                  <label className="block text-sm font-medium mb-2">Your Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="John Doe"
                    className="w-full px-4 py-2 bg-background border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Your Skills (comma separated)</label>
                  <textarea
                    name="skills"
                    value={formData.skills}
                    onChange={handleInputChange}
                    placeholder="React, TypeScript, UI Design, Leadership..."
                    rows={4}
                    className="w-full px-4 py-2 bg-background border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
              </div>
              <Button
                onClick={handleGenerateResume}
                disabled={isGenerating}
                className="w-full bg-primary hover:bg-primary/90"
              >
                <Zap className="w-4 h-4 mr-2" />
                {isGenerating ? "Generating..." : "Generate Resume"}
              </Button>
            </Card>
          </motion.div>

          <motion.div variants={itemVariants} className="space-y-4">
            {!generatedResume ? (
              <>
                <h3 className="text-2xl font-bold">What You Get</h3>
                <ul className="space-y-3">
                  {[
                    "Professional formatting",
                    "ATS-optimized content",
                    "Keyword suggestions",
                    "Multiple templates",
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-3">
                      <FileText className="w-5 h-5 text-primary flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </>
            ) : (
              <Card className="bg-card border-border p-6">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-bold">Your Generated Resume</h3>
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline" onClick={handleCopyResume} className="bg-transparent">
                      <Copy className="w-4 h-4 mr-1" />
                      {copied ? "Copied!" : "Copy"}
                    </Button>
                    <Button size="sm" variant="outline" onClick={handleDownloadResume} className="bg-transparent">
                      <Download className="w-4 h-4 mr-1" />
                      Download
                    </Button>
                  </div>
                </div>
                <div className="bg-background rounded p-4 max-h-96 overflow-y-auto">
                  <pre className="text-sm text-muted-foreground whitespace-pre-wrap font-sans">{generatedResume}</pre>
                </div>
                <Button
                  onClick={() => {
                    setGeneratedResume("")
                    setFormData({ name: "", skills: "" })
                  }}
                  variant="outline"
                  className="w-full mt-4 bg-transparent"
                >
                  Create Another Resume
                </Button>
              </Card>
            )}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
