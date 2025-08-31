import React, {useEffect} from 'react'

const Modal = () => {
   

    useEffect(() => {
        const timer = setInterval(() => {
            console.log('Me ejecuto cada segundo')
        }, 1000)

        return () => {
            clearTimeout(timer)
            console.log('Me ejecuto cuando se cierra el modal')
        }
    }, [])

  return (
    <div className='alert alert-warning'>
        Este es un modal
    </div>
  )
}

export default Modal