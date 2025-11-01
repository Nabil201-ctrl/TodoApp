// Temporary types until Convex generates proper types
export type TodoId = string;

export interface Todo {
    _id: TodoId;
    text: string;
    completed: boolean;
    created?: number;
}

export type Filter = 'All' | 'Active' | 'Completed';