import GastosGenerales from '@/components/GastosGenerales'
import ListaGastos from '@/components/ListaGastos'
import React from 'react'

export default function page() {
  return (
     <div>
      <GastosGenerales />
      <div className='mt-4'>
        <ListaGastos />
      </div>
    </div>
  )
}
