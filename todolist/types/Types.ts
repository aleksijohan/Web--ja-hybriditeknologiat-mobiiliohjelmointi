export type Task = {
    id: number
    text: string
    completed: boolean
}

export type TodoAction =
    | { type: 'add'; text: string }
    | { type: 'toggle'; id: number }
    | { type: 'remove'; id: number }