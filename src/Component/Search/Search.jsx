import React from 'react'
import { useAddContext } from '../../Context/ContextProvider'
const Search = () => {
  const {inputSearch, setInputSearch, handleSearchInputChange} = useAddContext()
  return (
    <div className='flex gap-[1rem] items-center w-[50%] mt-[1rem] bg-[#0F0D23] p-[1rem] rounded-[0.6rem]'>
        <span className='flex justify-center items-center'><img src='Vector.png' className='flex justify-center w-[2.5rem] h-[1.5rem] object-contain'/></span>
        <input type='text' name="search" value={inputSearch} placeholder='Search through 300+ movies online' className='outline-none border-0 w-screen text-[#A8B5DB] text-[1.2rem]' onChange={handleSearchInputChange} />
    </div>
  )
}
export default Search