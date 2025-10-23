import { useState, useEffect } from 'react'

const GlowButton = ({ children, onClick, className = "" }) => {
  const [mousePosition, setMousePosition] = useState({ x: '50%', y: '50%' })

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    setMousePosition({ x: `${x}px`, y: `${y}px` })
  }

  return (
    <button 
      className={`glow-btn ${className}`}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      style={{ '--x': mousePosition.x, '--y': mousePosition.y }}
    >
      {children}
    </button>
  )
}

export default GlowButton