import React from 'react'

// Keeps short hyphenated words such as "Task-Following" on one line.
export default function Title({ children }){
  return children.split(' ').map((word, index) => (
    <React.Fragment key={index}>
      {index > 0 && ' '}
      {word.includes('-') && word.length > 1 && word.length < 18 ? <span className="nowrap">{word}</span> : word}
    </React.Fragment>
  ))
}
