import Image from 'next/image'
import React from 'react'
import Heading from './typography/Heading'

export default function Logo() {
  return (
    <div className='relative z-60 flex justify-center items-center py-4'>
      <Heading level={3}><span className='text-primary'>Food</span>Tuck</Heading>
    </div>
  )
}
