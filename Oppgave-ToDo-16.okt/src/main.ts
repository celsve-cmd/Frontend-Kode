//Tilstand, events, render

//TILSTAND

import {
  getTodos,
  createTodo,
  deleteTodo,
  toggleTodo
} from "./api";

import type {
  Category,
  Func,
  Todo
} from "./types";

import {
  filter,
  filterWhere,
  negated,
  prop,
  sortBy,
  pipe,
  compose,
  length,
  identity
} from "./fun";

// ===============================================================
// 1. Tilstand – hva vet vi om akkurat nå?
// ===============================================================

let todos: Todo[] = [];

let filterCategory: Category | "all" = "all";

let showDone = false;


// ===============================================================
// 2. Konfigurerte filtre – partial application
//
// Hver av disse er KONFIGURERT. De venter bare på data.
// ===============================================================

const isDone: Func<Todo[], Todo[]> =
  filter(prop<Todo, "done">("done"));
  

const isNotDone: Func<Todo[], Todo[]> =
  filter(negated(prop<Todo, "done">("done")));

const isInCategory =
  (category: Category): Func<Todo[], Todo[]> =>
    filterWhere<Todo, "category">(
      prop<Todo, "category">("category"),
      category
    );

const byText: Func<Todo[], Todo[]> =
  sortBy<Todo>(prop<Todo, "text">("text"));


const visibleTodos = (list: Todo[]): Todo[] =>
    pipe(
        filterCategory === "all"
            ? identity
            : isInCategory(filterCategory),

        showDone ? identity : isNotDone,

        byText
    )(list);

const countDone: Func<Todo[], number> =
    compose(length, isDone);

const progressLine = (list: Todo[]): string => {
    const done = countDone(list);
    const total = list.length;

    if (total === 0) {
        return "Ingenting å gjøre.";
    }

    return `${done} av ${total} ferdig`;
};





//RENDERING
const escapeHtml = (text: string): string =>
  text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

const categoryLabel: Record<Category, string> = {
  home: "Hjem",
  work: "Jobb",
  shopping: "Shopping"
};

const todoToHtml = (todo: Todo): string => `
    <li class="${todo.done ? "done" : ""}">
        <input
            type="checkbox"
            id="toggle-${todo.id}"
            ${todo.done ? "checked" : ""}
        >
        <span class="text">
            ${escapeHtml(todo.text)}
        </span>
        <span class="category">
            ${categoryLabel[todo.category]}
        </span>
        <button id="delete-${todo.id}">
            Slett
        </button>
    </li>
`;

const todosToHtml = (list: Todo[]): string =>
  list.map(todoToHtml).join("");



//RENDER OG HENTING
function render(): void {
    const visible = visibleTodos(todos);

    document
        .querySelector<HTMLUListElement>("#todos")!
        .innerHTML = todosToHtml(visible);

    document
        .querySelector<HTMLParagraphElement>("#status")!
        .textContent = progressLine(todos);
}

async function loadTodos(): Promise<void> {
    const data = await getTodos();

    todos = data;

    render();
}

await loadTodos();


//LEGGE TIL
document
  .querySelector<HTMLFormElement>("#newTodoForm")!
  .addEventListener("submit", async event => {
    event.preventDefault();

    const input =
      document
        .querySelector<HTMLInputElement>("#text")!;

    const select =
      document
        .querySelector<HTMLSelectElement>(
          "#category"
        )!;

    if (input.value.trim() === "") {
      return;
    }

    const created = await createTodo(
      input.value,
      select.value as Category
    );

    todos = [...todos, created];

    input.value = "";

    render();
  });



//KRYSSE AV OG SLETTE
document
  .querySelector<HTMLUListElement>("#todos")!
  .addEventListener("click", async event => {
    const target = event.target as HTMLElement;

    const toggleId = Number(
      target.id.replace("toggle-", "")
    );

    if (toggleId) {
      const updated = await toggleTodo(toggleId);

      todos = todos.map(todo =>
        todo.id === updated.id ? updated : todo
      );

      render();
      return;
    }

    const deleteId = Number(
      target.id.replace("delete-", "")
    );

    if (deleteId) {
      await deleteTodo(deleteId);

      todos = todos.filter(
        todo => todo.id !== deleteId
      );

      render();
    }
  });

document
  .querySelector<HTMLSelectElement>("#filterCategory")!
  .addEventListener("change", event => {
    filterCategory = (
      event.target as HTMLSelectElement
    ).value as Category | "all";

    render();
  });

document
  .querySelector<HTMLInputElement>("#showDone")!
  .addEventListener("change", event => {
    showDone =
      (event.target as HTMLInputElement).checked;

    render();
  });