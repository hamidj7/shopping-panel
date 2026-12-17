import React from 'react'
import "./Errorbox.css"
function Errorbox({msg}) {
  return (
    <div>
    <h1 className='cms-empty-err'> {msg} </h1>
    </div>
  )
}

export default Errorbox