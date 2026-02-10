'use client'

export default function DotGrid() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-dark-950">
      <div 
        className="absolute inset-0"
        style={{
          backgroundImage: `radial-gradient(circle, rgba(56, 189, 248, 0.15) 1px, transparent 1px)`,
          backgroundSize: '40px 40px',
        }}
      />
    </div>
  )
}