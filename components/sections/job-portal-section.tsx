"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Briefcase, MapPin, DollarSign, Bookmark, BookmarkCheck } from "lucide-react"

interface Job {
  id: string
  title: string
  company: string
  location: string
  salary: string
  tags: string[]
}

export default function JobPortalSection() {
  const [jobs] = useState<Job[]>([
    {
      id: "1",
      title: "Frontend Developer",
      company: "TechCorp",
      location: "San Francisco, CA",
      salary: "$120K - $150K",
      tags: ["React", "TypeScript", "Tailwind CSS"],
    },
    {
      id: "2",
      title: "UX Designer",
      company: "Design Studio",
      location: "Remote",
      salary: "$90K - $120K",
      tags: ["Figma", "UI/UX", "Web Design"],
    },
    {
      id: "3",
      title: "Product Manager",
      company: "StartupXYZ",
      location: "New York, NY",
      salary: "$130K - $170K",
      tags: ["Product Strategy", "Analytics", "Leadership"],
    },
    {
      id: "4",
      title: "Full Stack Engineer",
      company: "CloudTech",
      location: "Remote",
      salary: "$140K - $180K",
      tags: ["Node.js", "React", "AWS"],
    },
  ])

  const [bookmarkedJobs, setBookmarkedJobs] = useState<Set<string>>(new Set())
  const [appliedJobs, setAppliedJobs] = useState<Set<string>>(new Set())
  const [searchTerm, setSearchTerm] = useState("")

  const handleBookmark = (jobId: string) => {
    const newBookmarked = new Set(bookmarkedJobs)
    if (newBookmarked.has(jobId)) {
      newBookmarked.delete(jobId)
    } else {
      newBookmarked.add(jobId)
    }
    setBookmarkedJobs(newBookmarked)
  }

  const handleApply = (jobId: string) => {
    const newApplied = new Set(appliedJobs)
    newApplied.add(jobId)
    setAppliedJobs(newApplied)
    alert("Application submitted! We'll notify you about the status.")
  }

  const filteredJobs = jobs.filter(
    (job) =>
      job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.tags.some((tag) => tag.toLowerCase().includes(searchTerm.toLowerCase())),
  )

  return (
    <section id="jobs" className="py-20 px-4 bg-card/50">
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <Briefcase className="inline-block w-8 h-8 text-primary mr-3" />
            Find Your Next Opportunity
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Curated job listings matched to your skills and preferences.
          </p>
        </motion.div>

        <motion.div
          className="mb-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <input
            type="text"
            placeholder="Search jobs by title, company, or skill..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-4 py-3 bg-background border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          />
          <p className="text-sm text-muted-foreground mt-2">{filteredJobs.length} jobs found</p>
        </motion.div>

        <motion.div
          className="grid md:grid-cols-2 gap-6"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          {filteredJobs.map((job) => (
            <motion.div key={job.id} whileHover={{ y: -5 }} transition={{ duration: 0.3 }}>
              <Card className="bg-card border-border p-6 hover:border-primary/50 transition h-full flex flex-col">
                <div className="flex justify-between items-start mb-2">
                  <div className="flex-1">
                    <h3 className="text-lg font-bold mb-1">{job.title}</h3>
                    <p className="text-primary text-sm font-semibold">{job.company}</p>
                  </div>
                  <button
                    onClick={() => handleBookmark(job.id)}
                    className="text-muted-foreground hover:text-primary transition"
                  >
                    {bookmarkedJobs.has(job.id) ? (
                      <BookmarkCheck className="w-5 h-5" />
                    ) : (
                      <Bookmark className="w-5 h-5" />
                    )}
                  </button>
                </div>

                <div className="space-y-2 mb-6 flex-1">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <MapPin className="w-4 h-4" />
                    {job.location}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <DollarSign className="w-4 h-4" />
                    {job.salary}
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mb-6">
                  {job.tags.map((tag) => (
                    <span key={tag} className="px-2 py-1 bg-primary/10 text-primary text-xs rounded">
                      {tag}
                    </span>
                  ))}
                </div>

                <Button
                  onClick={() => handleApply(job.id)}
                  disabled={appliedJobs.has(job.id)}
                  className={`w-full ${
                    appliedJobs.has(job.id) ? "bg-green-600 hover:bg-green-600/90" : "bg-primary hover:bg-primary/90"
                  }`}
                >
                  {appliedJobs.has(job.id) ? "Application Submitted" : "Apply Now"}
                </Button>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {filteredJobs.length === 0 && (
          <motion.div className="text-center py-12" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <p className="text-muted-foreground">No jobs found matching your search. Try different keywords.</p>
          </motion.div>
        )}
      </div>
    </section>
  )
}
