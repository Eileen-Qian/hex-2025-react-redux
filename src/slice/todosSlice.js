import { createSlice } from "@reduxjs/toolkit";

export const todosSlice = createSlice({
  name: "todos",
  initialState: [
    {
      id: 1,
      text: "這是一段話 副本 slice",
    },
  ],
  reducers: { // 狀態管理器
    createTodo(state, action) {
      state.push(action.payload);
    },
    removeTodo(state, action) {
      // 當 id 相同時移除該 todo
      // const index = state.findIndex((todo) => todo.id === action.payload);
      // state.splice(index, 1);
      // 當 id 不同時保留該項目
      return state.filter((todo) => todo.id !== action.payload)
    },
    updateTodo(state, action) {
      console.log(action.payload);
      const index = state.findIndex((todo) => todo.id === action.payload.id);
      state[index] = action.payload
    }
  }
});

// 定義的 reducers 可以用 actions 來匯出 (具名匯出)
// 這邊的 actions 就是上面的 reducers，會自動轉名
export const { createTodo, removeTodo, updateTodo } = todosSlice.actions;

export default todosSlice.reducer;
