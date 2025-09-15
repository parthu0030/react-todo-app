import { createContext, useContext } from "react";

// Create the context
export const TodoContext = createContext({
  todos: [
    {
      id: 1,
      todo: "Todo msg",
      completed: false,
    },
  ],
  addTodo: (todo) => {},
  updateTodo: (id, todo) => {},
  deleteTodo: (id) => {},
  toggleComplete: (id) => {},
});

// Custom hook to use the TodoContext
export const useTodo = () => {
  return useContext(TodoContext);
};

// Export the provider component
export const TodoProvider = TodoContext.Provider;
