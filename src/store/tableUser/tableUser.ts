import { createSlice } from "@reduxjs/toolkit";
import type { IInitialState } from "../../entities";
import { getUser, getUserById } from "../../api/api";

const initialState: IInitialState = {
  userData: [],
  IUserByID: {
    img: "",
    fullName: "",
    id: "",
    email:'',
    address:'',
    number:'',
  },
};

const userSlice = createSlice({
  name: "Users",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(getUser.fulfilled, (state: IInitialState, action) => {
      state.userData = action.payload || [];
    });
    builder.addCase(getUserById.fulfilled, (state: IInitialState, action) => {
      state.IUserByID = action.payload ;
    });
  },
});
export default userSlice.reducer;
