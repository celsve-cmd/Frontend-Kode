//Alt som rører fetch

import type { Todo } from "./types";

const API_BASE_URL = "http://localhost:3000";

export async function getTodos(): Promise<Todo[]> {
    const response = await fetch(
        `${API_BASE_URL}/api/todos`
    );

    return await response.json();
}

export async function createTodo(
    text: string,
    category: Todo["category"]
): Promise<Todo> {
    const response = await fetch(
        `${API_BASE_URL}/api/todos`,
        {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({ text, category })
        }
    );

    return await response.json();
}

export async function toggleTodo(id: number): Promise<Todo> {
    const response = await fetch(
        `${API_BASE_URL}/api/todos/${id}/toggle`,
        { method: "POST" }
    );

    return await response.json();
}

export async function deleteTodo(id: number): Promise<void> {
    const response = await fetch(
        `${API_BASE_URL}/api/todos/${id}`,
        { method: "DELETE" }
    );

    if (!response.ok) {
        throw new Error(
            `Kunne ikke slette todo ${id}: ${response.status}`
        );
    }
}