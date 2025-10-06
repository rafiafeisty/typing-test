import React, { useState, useEffect } from 'react'

const Home = () => {
  const [text, setText] = useState([])     
  const [desc, setDesc] = useState('')      
  const [typed, setTyped] = useState('')    
  const [startTime, setStartTime] = useState(null)
  const [errors, setErrors] = useState(0)
  const [speed, setSpeed] = useState(0)

  const fetching = async () => {
    const response = await fetch("http://localhost:5000/api/auth/gettext")
    if (!response.ok) {
      alert("not fetched")
      return
    }

    const data = await response.json()
    setText(data)

    if (data.length > 0) {
      const randomIndex = Math.floor(Math.random() * data.length)
      setDesc(data[randomIndex].description)
    }
  }

  useEffect(() => {
    fetching()
  }, [])

  const handleTyping = (e) => {
    const input = e.target.value
    setTyped(input)

    if (!startTime && input.length === 1) {
      setStartTime(Date.now())
    }

    let errCount = 0
    for (let i = 0; i < input.length; i++) {
      if (input[i] !== desc[i]) {
        errCount++
      }
    }
    setErrors(errCount)

    if (input.length === desc.length) {
      const timeTakenMinutes = (Date.now() - startTime) / 1000 / 60
      const wordsTyped = input.trim().split(/\s+/).length
      const wpm = Math.round(wordsTyped / timeTakenMinutes)
      setSpeed(wpm)
    }
  }

  const renderHighlightedText = () => {
    return desc.split('').map((char, index) => {
      let className = ""

      if (index < typed.length) {
        if (typed[index] === char) {
          className = "text-green-600"
        } else {
          className = "text-red-600 bg-red-100"
        }
      } else {
        className = "text-gray-400"
      }

      return (
        <span key={index} className={className}>
          {char}
        </span>
      )
    })
  }
  
  const starting = () => {
    fetching()
  }

  return (
    <>
      <div className="min-h-screen flex flex-col items-center justify-center px-4 py-8">
        {/* Heading */}
        <div className="text-center mb-6 sm:mb-8 md:mb-10">
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-blue-950">
            Welcome to Typing Speed Checker
          </h1>
        </div>

        <div className="text-center mb-6 sm:mb-8">
          <p className="text-base sm:text-lg md:text-xl font-medium">
            Enter the text as given and check your typing speed.
          </p>
        </div>

        {/* Text Area Section */}
        <div className="mb-6 sm:mb-8 w-full max-w-[300px] sm:max-w-[500px] md:max-w-[600px] lg:max-w-[800px] relative">
          {/* Highlighted reference text */}
          <div className="absolute top-0 left-0 p-2 font-mono text-sm sm:text-base md:text-lg leading-relaxed whitespace-pre-wrap pointer-events-none w-full h-full overflow-hidden">
            {renderHighlightedText()}
          </div>

          {/* Typing area */}
          <textarea
            className="border border-black rounded-md p-2 h-24 sm:h-32 md:h-48 lg:h-64 w-full resize-none bg-transparent text-black font-mono text-sm sm:text-base md:text-lg leading-relaxed caret-black relative z-10"
            value={typed}
            onChange={handleTyping}
            autoComplete="off"
            autoCorrect="off"
            autoCapitalize="off"
            spellCheck="false"
          ></textarea>
        </div>

        {/* Stats */}
        <div className="grid gap-3 sm:gap-4 w-full max-w-xs sm:max-w-md text-center">
          {/* Accuracy */}
          <div className="flex justify-between items-center gap-2 sm:gap-4">
            <p className="bg-green-300 w-24 sm:w-28 md:w-32 rounded-md py-1 px-2 font-semibold text-sm sm:text-base">
              Accuracy:
            </p>
            <span className="inline-block w-16 sm:w-20 text-center font-mono text-sm sm:text-base">
              {typed.length > 0
                ? `${Math.max(
                    0,
                    ((typed.length - errors) / typed.length) * 100
                  ).toFixed(1)}%`
                : '0%'}
            </span>
          </div>

          {/* Speed */}
          <div className="flex justify-between items-center gap-2 sm:gap-4">
            <p className="bg-green-300 w-24 sm:w-28 md:w-32 rounded-md py-1 px-2 font-semibold text-sm sm:text-base">
              Speed:
            </p>
            <span className="inline-block w-16 sm:w-20 text-center font-mono text-sm sm:text-base">
              {speed} WPM
            </span>
          </div>

          {/* Errors */}
          <div className="flex justify-between items-center gap-2 sm:gap-4">
            <p className="bg-red-300 w-24 sm:w-28 md:w-32 rounded-md py-1 px-2 font-semibold text-sm sm:text-base">
              Errors:
            </p>
            <span className="inline-block w-16 sm:w-20 text-center font-mono text-sm sm:text-base">
              {errors}
            </span>
          </div>

          {/* Start button */}
          <div className="flex justify-center items-center gap-2 sm:gap-4 mt-2">
            <button 
              className="bg-green-400 w-24 sm:w-28 md:w-32 rounded-md py-1 px-2 font-semibold hover:bg-green-500 transition text-sm sm:text-base"
              onClick={starting}
            >
              Click to Start
            </button>
          </div>
        </div>
      </div>
    </>
  )
}

export default Home