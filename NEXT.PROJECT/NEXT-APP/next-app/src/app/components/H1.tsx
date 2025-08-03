import React from 'react'

type Props = {
    txt: string
}

export default function H1({txt}: Props) {
  return (
    <h1>{txt}</h1>
  )
}