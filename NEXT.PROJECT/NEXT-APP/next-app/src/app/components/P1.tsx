import React from 'react'

type Props = {
    txt: string
    className?: string
}

export default function P1({txt , className}: Props) {
  return (
    <p className={className}>{ txt }</p>
  )
}