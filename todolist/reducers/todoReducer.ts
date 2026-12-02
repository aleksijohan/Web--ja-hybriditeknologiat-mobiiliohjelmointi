import { Task, TodoAction} from '../types/Types'

export const initialState: Task[] = []

export function todoReducer(state: Task[], action: TodoAction): Task[] {
  switch (action.type) {
    case 'add': {
      
      return [{ id: Date.now(), text: action.text, completed: false }, ...state]
    }
    case 'toggle':
      return state.map(t =>
        t.id === action.id ? { ...t, completed: !t.completed } : t
      )
    case 'remove':
      return state.filter(t => t.id !== action.id)
    default:
      throw new Error('Unknown action')
  }
}
