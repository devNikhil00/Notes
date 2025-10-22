import { createSlice } from '@reduxjs/toolkit'
import toast from 'react-hot-toast'

const initialState = {
  pastes: localStorage.getItem('pastes') ? JSON.parse(localStorage.getItem('pastes')) : [],
}

export const pasteSlice = createSlice({
  name: 'paste',
  initialState,
  reducers: {
    addToPaste: (state, action) => {
      const paste = action.payload
      //check is the title alredy exist
      const exists = state.pastes.find(item => item.title === paste.title);
      if (exists) {
        toast.error("Paste with this title already exists!");
        return;
      }


      state.pastes.push(paste)
      localStorage.setItem('pastes', JSON.stringify(state.pastes));
      toast.success("Paste created successfully!");
    },
    UpdateTopaste: (state, action) => {
      const paste = action.payload
      const index = state.pastes.findIndex(p => p._id === paste._id);
      if(index>= 0){
        state.pastes[index] = paste
        localStorage.setItem('pastes', JSON.stringify(state.pastes))
        toast.success("Paste updated successfully!");
      }
    },
    resetTopaste: (state, action) => {
      state.pastes = []
      localStorage.setItem('pastes', JSON.stringify(state.pastes))
    },
    removeFromPaste: (state, action) => {
      const pasteId = action.payload;
      const index = state.pastes.findIndex(p => p._id === pasteId);
      if (index >= 0) {
        state.pastes.splice(index, 1);
        localStorage.setItem('pastes', JSON.stringify(state.pastes));
        toast.success("Paste removed successfully!"); 
      }
    },
  },
})

// Action creators are generated for each case reducer function
export const { addToPaste, UpdateTopaste, resetTopaste, removeFromPaste } = pasteSlice.actions

export default pasteSlice.reducer