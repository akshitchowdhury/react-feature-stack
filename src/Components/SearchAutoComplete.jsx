import React, { useState } from 'react'
import technologies from './technologies'

const SearchAutoComplete = () => {
  
    const[data,setData] = useState([...technologies])
    const[searchText,setSearchText] = useState("")

    const handleSearch=(e)=>{
      const value = e.target.value
      console.log("Value", value)
      setSearchText(value)
      // const filteredData = []
      const query = value.trim().toLowerCase()
      setData([...technologies].filter(f=>f.name.toLowerCase().includes(query)))
      
      
    }
  return (
  <>
  <div className='flex flex-col gap-4 '>
  <input className='border-2 border-yellow-500 p-2 rounded-md' 
  onChange={(e)=>handleSearch(e)} value={searchText}
   />
    {
    data.length!=0 ?     data.map((item,index)=>(<>
        <div key={item.id}>
            {item.name}
        </div>
        
        </>))
        :(<>
        <p>No results found</p>
        </>)
    }
    </div>
  </>
  )
}

export default SearchAutoComplete
