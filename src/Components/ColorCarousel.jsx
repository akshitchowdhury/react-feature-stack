import React, { useState } from 'react'

const ColorCarousel = () => {
  const colorData = ["red","blue","green","yellow"]
    const[colorIndx,setColorIndx] = useState(0)
  const handleNext = ()=>{
    if(colorIndx>=colorData.length-1){
        setColorIndx(0)
    }
    else{
        setColorIndx(prev=>prev+1)

    }
      }
  const handlePrev = ()=>{
    if(colorIndx<=0){
    setColorIndx(colorData.length-1)    
    }
    else{
        setColorIndx(prev=>prev-1)

    }
      }
    return (
        <>
    <div className='flex flex-row justify-center'>
      <div style={{background : colorData[colorIndx]}} className={`border-2 border-amber-400
        rounded-md w-[500px] h-[500px]`}>
        {
            colorData[colorIndx]
        }
      </div>
       
    </div>
    <br/>
    <div className='flex flex-row justify-center gap-4'>
        {
            colorData.map((item,index)=>(<>
            <div style={{background : index===colorIndx? colorData[colorIndx] : "white"}}
            className='border-2 border-black rounded-full w-[20px] h-[20px]' >

            </div>
            </>))
        }
    </div>
    <br/>
    <div className='flex flex-row gap-4 justify-center'>
     <button
     onClick={handlePrev}
     className='p-2 rounded-md border-2 border-blue-500'>
          Prev
        </button>
        <button
        onClick={handleNext}
        className='p-2 rounded-md border-2 border-green-400'>
            Next
        </button>
        </div>
    </>
  )
}

export default ColorCarousel
