import React from 'react'

// The site logo, a robot arm, in the colors of the current theme. public/icon.svg is the same drawing.
export default function Mark(){
  return (
    <svg className="mark" viewBox="0 0 64 64" aria-hidden="true">
      <mask id="mark-gaps" maskUnits="userSpaceOnUse" x="0" y="0" width="64" height="64">
        <rect width="64" height="64" fill="#fff" />
        <circle cx="24" cy="13" r="10.5" />
        <circle cx="46" cy="33" r="10.5" />
      </mask>
      <path d="M46 56V33L24 13L8 39" mask="url(#mark-gaps)" fill="none" stroke="currentColor" strokeWidth="8" />
      <path d="M31 53H61V60H31Z" fill="currentColor" />
      <circle cx="24" cy="13" r="7.5" fill="currentColor" />
      <circle className="mark-joint" cx="46" cy="33" r="7.5" />
    </svg>
  )
}
