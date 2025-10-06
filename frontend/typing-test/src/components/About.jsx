import React from 'react'
import about from './images/about.png'

function About() {
  return (
    <>
      <div className="w-full max-w-6xl m-auto mt-10 mb-14 px-4">
        
        {/* Heading */}
        <div className="text-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-blue-950">
            About Us
          </h1>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-10 mt-10 items-center">
          
          <div className="flex justify-center">
            <img 
              src={about} 
              alt="typing" 
              className="h-[250px] sm:h-[350px] md:h-[450px] lg:h-[500px] object-contain" 
            />
          </div>

          <div className="space-y-6 text-justify sm:text-left">
            <p className="text-base sm:text-lg leading-relaxed">
              A website for checking typing skills is centered on an interactive test 
              where a user types a provided text, which can be a random word list or 
              a structured passage. The test environment gives immediate visual feedback, 
              typically highlighting the current word and indicating errors by changing 
              the text color. The duration of the test is usually selectable, offering 
              options like one, three, or five minutes.
            </p>
            <p className="text-base sm:text-lg leading-relaxed">
              The core function is to provide key performance metrics upon completion. 
              The primary results are the user's effective Words Per Minute (WPM) and 
              their Accuracy score, expressed as a percentage. The platform also details 
              the total number of errors and the Characters Per Minute (CPM). This 
              numerical data provides a clear assessment of both the user's speed and 
              precision.
            </p>
          </div>

        </div>
      </div>
    </>
  )
}

export default About
