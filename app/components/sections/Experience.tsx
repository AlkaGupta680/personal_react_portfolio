'use client'

import AnimatedText from '../common/AnimatedText'
import Image from 'next/image'
import GradientBackground from '../common/GradientBackground'
import ExperienceModal from './Motal'
import { useState } from 'react'

// Define experience entry type
type Experience = {
  id: number          // Unique identifier
  title: string       // Position title
  company: string     // Company name
  period: string      // Work period
  logo: string        // Company logo path (stored in public/companyicon/)
  skills: string[]    // Skills list (corresponding icons stored in public/skills/, filename in lowercase)
  description: string // Work description
}

// Example data
// Usage instructions:
// 1. Copy template below and modify content as needed
// 2. Place logo images in public/companyicon/ directory
// 3. Skills icons will be automatically fetched from public/skills/ directory
//    Example: "JavaScript" -> public/skills/javascript.png
// 4. Recommended to sort experience entries in reverse chronological order
const experiences: Experience[] = [
  {
    id: 1,
    title: "Software Engineer ",
    company: "Coding Club India, India",
    period: "Jan 2026 - Present",
    logo: "/companyicon/company2.png", // Logo image path
    skills: ["React", "JavaScript", "Node.js" ,"DBMS"], // Skills list
    description: "Developed 6 full-stack features using React.js, Node.js and Express.js, delivering each within a 2-week sprint. • Designed 12 RESTful APIs backed by MongoDB, reducing average response time by 30% across 5 high-traffic endpoints. • Implemented JWT authentication and role-based access control for 3 user roles, securing 15+ protected routes. • Strengthened code quality by reviewing 25+ pull requests and writing 40 test cases, reducing production defects by 20%. • Collaborated with a 5-member team in Agile sprints, shipping 4 production releases through Git-based workflows."
  },
  {
    id: 2, 
    title: "Software Development Intern",
    company: "ProLearnEdu, India",
    period: "Jul 2025 - Sep 2025",
    logo: "/companyicon/company22.png",
    skills: ["React", "JavaScript", "Node.js" ,"DBMS"],
    description: "Migrated the company website backend to Node.js after reviewing 15+ legacy modules, cutting average page load time by 30% across 8 pages. • Established MongoDB as the primary database by designing 6 collections that stored 2,000+ records with consistent retrieval times. • Resolved 12 front-end defects and refreshed the visual design of 8 pages while maintaining existing application code. • Accelerated release cycles by documenting 10 API routes and testing each in Postman before 3 weekly deployments."
  },
{
    id: 2, 
    title: "Software Development Intern",
    company: "ProLearnEdu, India",
    period: "Jun 2024 -Aug 2024",
    logo: "/companyicon/company1.png",
    skills: ["React", "JavaScript", "Node.js" ,"DBMS"],
    description: "Developed 5 web application features using React.js, Node.js and PHP, shipping each within a 2-week sprint. Jun 2024– Aug 2024 • Designed 10 RESTful APIs and tuned database queries, improving response times by 25% across 3 core endpoints. • Streamlined delivery through weekly code reviews and sprint planning with a 6-member team, merging 20+ pull requests. • Boosted page responsiveness by 20% after refactoring 4 front-end components and validating fixes against 30 test cases."
  }
];

export default function Experience() {
  const [modalOpen, setModalOpen] = useState(false)
  const [selectedExperience, setSelectedExperience] = useState<number | null>(null)

  return (
    <section id="experience" className="container mx-auto px-4 sm:px-8 md:px-12">
      <div className="
        min-h-screen
        flex flex-col items-center justify-center
        py-16 md:py-20
        relative
        overflow-hidden
      ">
        {/* Optional gradient background component */}
        {/* You can adjust background colors by modifying gradientColors */}
        {/* Examples:
          Blue theme: start:'#3B82F6' end:'#1E40AF'
          Green theme: start:'#10B981' end:'#047857'
          Pink theme: start:'#EC4899' end:'#BE185D'
        */}
        <GradientBackground 
          sectionId="experience"
          gradientColors={{
            start: '#7C3AED',  // Light violet
            end: '#5B21B6'     // Deep violet
          }}
        />

        <AnimatedText>
          <h1 className="text-3xl sm:text-4xl font-bold mb-12 text-center relative z-10">
            Experience
          </h1>
        </AnimatedText>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 relative z-0 max-w-6xl w-full">
          {experiences.map((experience) => (
            <div key={experience.id}>
              <AnimatedText>
                <div 
                  onClick={() => {
                    setSelectedExperience(experience.id)
                    setModalOpen(true)
                  }}
                  className="
                    bg-white/[0.1] dark:bg-black/[0.2]
                    backdrop-blur-[20px]
                    rounded-2xl
                    border border-white/[0.1] dark:border-white/[0.1]
                    p-6
                    transition-all duration-300
                    hover:-translate-y-1
                    hover:shadow-xl
                    cursor-pointer
                    h-full
                  "
                >
                  <div className="flex items-center gap-4 mb-4">
                    <div className="relative w-12 h-12 rounded-xl overflow-hidden flex-shrink-0">
                      <Image
                        src={experience.logo}
                        alt={experience.company}
                        fill
                        className="object-cover"
                      />
                    </div>
                    
                    <div className="flex-1">
                      <h3 className="
                        text-base sm:text-lg md:text-xl  /* Mobile: 16px, sm:18px, md:20px */
                        font-bold 
                        mb-1
                      ">
                        {experience.title}
                      </h3>
                      
                      <p className="text-base text-gray-600 dark:text-gray-400">
                        {experience.company}
                      </p>
                    </div>
                  </div>

                  <p className="text-base text-gray-600 dark:text-gray-400 mb-4">
                    {experience.period}
                  </p>
                  
                  <p className="text-lg text-gray-600 dark:text-gray-400 mb-6">
                    {experience.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2">
                    {experience.skills.map((skill) => (
                      <span
                        key={skill}
                        className="
                          px-3 py-1
                          text-sm
                          rounded-full
                          bg-white/[0.05] dark:bg-white/[0.05]
                          backdrop-blur-[8px]
                          border border-white/[0.05]
                          text-gray-600 dark:text-gray-400
                        "
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </AnimatedText>
            </div>
          ))}
        </div>
      </div>

      <ExperienceModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        experienceId={selectedExperience ?? 1}
      />
    </section>
  )
}
