
import { useState } from 'react'
import { useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';

const Viewpaste = () => {

  const{id} = useParams();
  const allPastes = useSelector((state) => state.paste?.pastes);
  const paste = allPastes.find(p => p._id === id);
  
  const [title, setTitle] = useState(paste ? paste.title : "");
  const [value, setValue] = useState(paste ? paste.content : "");

  return (
    <div className='flex flex-col mt-5  justify-center text-center gap-4 '>
      <div className=' gap-4 flex justify-center'>
        <input
          className='p-2 border border-zinc-600 w-86 outline-none focus:ring-1 focus:ring-zinc-500'
          type="text"
          disabled
          placeholder="Enter text here..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
     
    </div>
    <div>
      <textarea
        className='p-2 border border-zinc-600 w-[500px] outline-none focus:ring-1 focus:ring-zinc-500'
        placeholder='Enter your text here...'
        value={value}
        onChange={(e) => setValue(e.target.value)}
        rows={10}
        disabled
      />
    </div>
    </div>
    
  )
}

export default Viewpaste;
