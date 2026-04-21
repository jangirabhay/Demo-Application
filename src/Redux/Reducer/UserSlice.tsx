import { createSlice } from '@reduxjs/toolkit';

const userSlice = createSlice({
  name: 'user',
  initialState: {
    name: '',
    surname: '',
    isLogin: false,
  },
  reducers: {
    addName: (state, actoin) => {
      state.name = actoin.payload;
    },
    addSurname: (state, actoin) => {
      state.surname = actoin.payload;
    },
    isLogin: (state, actoin) => {
      state.isLogin = actoin.payload;
    },
  },
});

export const { addName, addSurname, isLogin } = userSlice.actions;
export default userSlice.reducer;
