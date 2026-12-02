import { useReducer } from 'react'
import { todoReducer, initialState } from '../reducers/todoReducer'

export function useTodos() {
  const [tasks, dispatch] = useReducer(todoReducer, initialState)

  const addTask = (text: string) => {
    if (!text.trim()) return
    dispatch({ type: 'add', text: text.trim() })
  }

  const toggleTask = (id: number) => {
    dispatch({ type: 'toggle', id })
  }

  const removeTask = (id: number) => {
    dispatch({ type: 'remove', id })
  }

  return {
    tasks,
    addTask,
    toggleTask,
    removeTask,
  }
}
