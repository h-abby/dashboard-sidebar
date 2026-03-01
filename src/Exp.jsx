import React from 'react'

function Exp() {
const [toggle, setToggle] = React.useState(false)
  
  return (
    <>
    <button onClick={()=> setToggle(!toggle)}>Toggle</button>
    <div className='flex-cont'>
        <div className={`${toggle? "item one toggle-div-one " : "item one" } `}></div>
        <div className={`${toggle? "item two toggle-div-two " : "item two" } `}></div>
    </div>
    <br/>
    <div>
      <span>text...</span>
    </div>
    </>
  )
}

export default Exp