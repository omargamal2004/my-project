import React from 'react'

type Props = {
    txt : string
    className?: string
}

export default function LINKK({txt , className}: Props) {
  return (
    <div className={className}>{txt}</div>
  )
}