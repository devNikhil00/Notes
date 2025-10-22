import React, { useEffect } from 'react'
import { useState } from 'react'
import { useSearchParams } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addToPaste, UpdateTopaste } from '../redux/pasteSlice';
import { useSelector } from 'react-redux';

const Home = () => {
  const [title, setTitle] = useState("");
  const [value, setValue] = useState("");
  const [searchParams, setSearchParams] = useSearchParams("");
  const pasteId = searchParams.get("pasteId");
  const dispatch = useDispatch();
  const allPastes = useSelector((state) => state.paste?.pastes);

   useEffect(()=>{
      if(pasteId)
      {
        const paste = allPastes.find(p => p._id === pasteId);
        setTitle(paste.title);
        setValue(paste.content);
      }
    },[pasteId])

  const createpaste=()=>{
    const paste={
      title,
      content: value,
      _id: pasteId || Date.now().toString(36),
      createdAt:new Date().toISOString(),
    }
   
    if(pasteId){
      // Update existing paste
      dispatch(UpdateTopaste(paste));

    }else{
      // Create new paste
      dispatch(addToPaste(paste));
    }
    //after creation

    setTitle("");
    setValue("");
    setSearchParams({});
  }

  return (
    <div className='flex flex-col mt-5  justify-center text-center gap-4 '>
      <div className=' gap-4 flex justify-center'>
        <input
          className='p-2 border border-zinc-600 w-86 outline-none focus:ring-1 focus:ring-zinc-500'
          type="text"
          placeholder="Enter text here..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <button 
        onClick={createpaste}
        className='bg-blue-500 text-white px-4 py-1 rounded'>
        {pasteId ? "Update My Paste" : "Create My Paste"}
      </button>
    </div>
    <div>
      <textarea
        className='p-2 border border-zinc-600 w-[500px] outline-none focus:ring-1 focus:ring-zinc-500'
        placeholder='Enter your text here...'
        value={value}
        onChange={(e) => setValue(e.target.value)}
        rows={10}
      />
    </div>
    </div>
    
  )
}

export default Home;
