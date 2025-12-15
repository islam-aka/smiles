import React from 'react'

interface EmptyType {
    width?: number
    height?: number
}
const EmptyContainer = ({width, height}: EmptyType) => {
  return (
    <div style={{width: width, height: height}}></div>
  )
}

export default EmptyContainer