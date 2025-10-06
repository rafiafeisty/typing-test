import React from 'react'
import { useNavigate } from 'react-router-dom'

const Footer = () => {
  const navigate=useNavigate()
  return (
    <>
      <div className='bottom-0 border-t-2 grid grid-cols-1 sm:grid-cols-2 gap-20 items-center'>
        <div className='mt-4 ml-8 mb-8'>
          <h1 className='font-heading text-2xl font-bold'>Quick Links</h1>
        </div>
        <div className='mx-auto grid grid-col-1 space-y-4 mt-4 items-center justify-center'>
          <a href="/">Home</a>
          <a href="/about">About</a>
        </div>
      </div>
      <div className='border-t-2 mt-4 w-full grid grid-cols-1 text-center font-bold'>
        <p className='mt-3 py-8'>copyright © | 2025</p>
      </div>
    </>
  )
}

export default Footer
