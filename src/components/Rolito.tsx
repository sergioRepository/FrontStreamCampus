/** Rolito: la mascota (rollo de película con ojos). mood cambia la boca/ojos. */
export function Rolito({ mood = 'happy', spin = false, className = 'h-24 w-24' }: {
  mood?: 'happy' | 'sad' | 'off'
  spin?: boolean
  className?: string
}) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <g className={spin ? 'origin-center animate-spin [animation-duration:2.4s]' : ''}>
        <circle cx="50" cy="50" r="40" fill="#1B1829" stroke="#8B5CF6" strokeWidth="3" />
        {[0, 72, 144, 216, 288].map((a) => (
          <circle key={a} cx={50 + 27 * Math.cos((a * Math.PI) / 180)} cy={50 + 27 * Math.sin((a * Math.PI) / 180)} r="7" fill="#0B0A12" stroke="#34304A" strokeWidth="2" />
        ))}
      </g>
      {mood === 'off' ? (
        <>
          <path d="M38 46l6 6M44 46l-6 6M56 46l6 6M62 46l-6 6" stroke="#FF4D4D" strokeWidth="3" strokeLinecap="round" />
          <path d="M42 64h16" stroke="#B7B2D0" strokeWidth="3" strokeLinecap="round" />
        </>
      ) : (
        <>
          <circle cx="41" cy="48" r="5" fill="#F5F3FF" />
          <circle cx="59" cy="48" r="5" fill="#F5F3FF" />
          <circle cx="42" cy="49" r="2.2" fill="#0B0A12" />
          <circle cx="60" cy="49" r="2.2" fill="#0B0A12" />
          <path d={mood === 'sad' ? 'M42 66q8-6 16 0' : 'M42 61q8 7 16 0'} fill="none" stroke="#FF2E93" strokeWidth="3" strokeLinecap="round" />
        </>
      )}
    </svg>
  )
}
