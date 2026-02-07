import { createSlice } from "@reduxjs/toolkit";

export const todosSlice = createSlice({
  name: "todos",
  initialState: [
    {
      id: 1,
      text: "這是一段話 副本 slice",
    },
  ],
});

export default todosSlice.reducer;
