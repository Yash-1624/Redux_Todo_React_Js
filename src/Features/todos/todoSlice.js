import { createSlice, createAction } from "@reduxjs/toolkit";

// An external action — we'll handle it using the "builder" pattern in extraReducers
export const resetAll = createAction("todos/resetAll");

const todoSlice = createSlice({
    name: "todos",
    initialState: {
        list: [
            // optional starter examples — commented out
            // { id: 1, text: "Welcome! Add your task", completed: false }
        ],
    },
    reducers: {
        addTodo: (state, action) => {
            state.list.unshift({
                id: Date.now(),
                text: action.payload,
                completed: false,
            });
        },
        updateTodo: (state, action) => {
            const { id, text } = action.payload;
            const todo = state.list.find((t) => t.id === id);
            if (todo) todo.text = text;
        },
        deleteTodo: (state, action) => {
            state.list = state.list.filter((t) => t.id !== action.payload);
        },
        toggleTodo: (state, action) => {
            const todo = state.list.find((t) => t.id === action.payload);
            if (todo) todo.completed = !todo.completed;
        },
        clearCompleted: (state) => {
            state.list = state.list.filter((t) => !t.completed);
        },
    },
    extraReducers: (builder) => {
        // THIS is the "builder" usage — we handle the external resetAll action here.
        // When resetAll is dispatched, the builder callback clears all todos.
        builder.addCase(resetAll, (state) => {
            state.list = [];
        });

        // you can add builder.addCase for async thunks (pending/fulfilled/rejected) later.
    },
});

export const { addTodo, updateTodo, deleteTodo, toggleTodo, clearCompleted } =
    todoSlice.actions;
export default todoSlice.reducer;
