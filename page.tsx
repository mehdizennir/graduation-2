'use client'

import { useState, useEffect } from 'react'
import Confetti from '@/components/confetti'

export default function Home() {
  const [showMessage, setShowMessage] = useState(false)
  const [showConfetti, setShowConfetti] = useState(false)

  useEffect(() => {
    setShowConfetti(true)
  }, [])

  return (
    <main className="min-h-screen bg-gradient-to-b from-background to-secondary flex items-center justify-center p-6">
      {showConfetti && <Confetti />}
      
      <div className="flex flex-col items-center gap-8 max-w-2xl w-full">
        {/* Hello Kitty Character */}
        <div className="w-64 h-64 sm:w-80 sm:h-80 animate-float">
          <img
            src="/hello-kitty.png"
            alt="Hello Kitty celebrating"
            className="w-full h-full object-contain"
          />
        </div>

        {/* Button */}
        <button
          onClick={() => setShowMessage(!showMessage)}
          className="px-8 py-4 bg-primary text-primary-foreground rounded-full font-bold text-lg hover:shadow-lg hover:scale-105 transition-all duration-300"
        >
          {showMessage ? "Hide Message" : "Click Here"}
        </button>

        {/* Message */}
        {showMessage && (
          <div className="animate-in fade-in duration-500 bg-white rounded-3xl p-8 sm:p-12 shadow-xl border-4 border-primary">
            <p className="text-lg leading-relaxed text-foreground text-center space-y-4">
              <span className="block text-2xl font-bold mb-4">I&apos;m so incredibly proud of you!</span>
              
              <span className="block mt-6">
                You did it! You graduated! I wanted to take a moment to tell you how amazing you truly are. Your dedication, hard work, and determination have been nothing short of inspiring. Every late night, every challenge you faced, every obstacle you overcame—it all led to this beautiful moment.
              </span>

              <span className="block">
                Your success isn&apos;t just about the degree you earned; it&apos;s about the person you&apos;ve become. You&apos;ve shown such strength, resilience, and grace throughout your journey. I&apos;ve watched you grow, learn, and push yourself beyond what you thought was possible. That takes real courage.
              </span>

              <span className="block">
                You should be so proud of yourself because I absolutely am. The world is lucky to have someone like you in it—someone who is intelligent, capable, kind, and full of potential. Your graduation is just the beginning of incredible things to come.
              </span>

              <span className="block">
                I believe in you with all my heart. I know you&apos;re going to do extraordinary things. Congratulations, my dear. You&apos;ve earned every bit of this happiness. 💖
              </span>
            </p>
          </div>
        )}
      </div>
    </main>
  )
}
