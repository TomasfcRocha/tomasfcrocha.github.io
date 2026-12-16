'use client'

import { useState, useEffect } from 'react'

export default function Year() {
  const [year, setYear] = useState('')

  useEffect(() => {
    setYear(new Date().getFullYear().toString())
  }, [])

  return <>{year}</>
}   