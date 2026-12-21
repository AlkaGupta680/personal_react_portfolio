'use client'

import AnimatedText from "../common/AnimatedText"

export default function About() {
  return (
    <section id="about" className="min-h-screen w-full flex items-center justify-center p-8">
      <div className="max-w-2xl space-y-12">
        <AnimatedText>
          <h1 className="text-4xl font-bold mb-8">About Me</h1>
        </AnimatedText>

        <div className="space-y-8">
          <AnimatedText>
            <div className="space-y-4">
              <p className="text-lg text-foreground/80 leading-relaxed">
             Hi! I'm Alka, a B.Tech graduate in Electronics and
        Communication Engineering from IGDTUW, Delhi (2026).
        I'm passionate about software development, problem-solving,
        and building scalable applications. I have a strong
        foundation in Data Structures and Algorithms using C++.
              </p>
              <p className="text-lg text-foreground/80 leading-relaxed">
               I have one year of experience as a Software Development
        Engineer at Coding Club India, where I've worked on
        strengthening my software development skills and gaining
        practical experience. My technical skill set includes
        C++, JavaScript, React.js, Next.js, Node.js, Express.js,
        MongoDB, HTML, and CSS.
        </p>
            </div>
          </AnimatedText>


          
        </div>
      </div>
    </section>

  )
}