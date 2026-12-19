import React from 'react'

// "In progress" with a small light that blinks.
export default function Status({ children }){
  return <span className="status"><i className="light" aria-hidden="true" />{children}</span>
}
