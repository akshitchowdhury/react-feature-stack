import React, { useRef, useState } from 'react'

const Otp = () => {
 
    
    const[otp,setOtp] = useState( ["","","","","",""])
    const otpRef = useRef([])

    const handleOtpChange =(e,indx)=>{

        const value = e.target.value
        const regex = /[^0-9]+/

        if (regex.test(value)){
        return
    }   
     
     
        const updatedOtp = [...otp]

        updatedOtp[indx] = value
     
        setOtp(updatedOtp)

        if(value!="" && indx<updatedOtp.length-1){
            otpRef.current[indx+1]?.focus()
        }
        
    }
    return (
        <>
    <div className='flex flex-row gap-4 justify-center items-center'>
        {
            otp.map((item,index)=>(<>
            <input
            value={otp[index]}
            ref={(el)=>otpRef.current[index] = el}
             onChange={(e)=>handleOtpChange(e,index)}
            maxLength={1}
             className='rounded-md 
            w-10 h-10 border-2 border-yellow-500 '/>

            
            </>))
        }
    </div>
    
</>
  )
}

export default Otp
