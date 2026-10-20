//API-et, port 3000

import express from "express";
import cors from "cors";

const app = express();

app.use(cors());
app.use(express.json());

type Category = "home" | "work" | "shopping";

type Todo = {
    id: number;
    text: string;
    done: boolean;
    category: Category;
};

type CreateTodoRequest = {
    text: string;
    category: Category;
};


//Dataene
let todos: Todo[] = [
    { id: 1, text: "Kjøpe melk", done: false, category: "shopping" },
    { id: 2, text: "Svare på e-post", done: true, category: "work" },
    { id: 3, text: "Vaske klær", done: false, category: "home" },
    { id: 4, text: "Skrive møtereferat", done: false, category: "work" }
];

let nextId = 5;

//Latency
const delay = (ms: number) =>
    new Promise<void>(resolve =>
        setTimeout(resolve, ms)
    );

//GET
/*app.get("/api", async (request, response) => {
    await delay(300);

    response.json("Hei fra API-et!");

    //http://localhost:3000/api
});*/

app.get("/api/todos", async (request, response) => {
    await delay(300);

    response.json(todos);
});
app.listen(3000, () => {
    console.log(
        "API kjører på http://localhost:3000"
    );
});


//POST
app.post("/api/todos", async (request, response) => {
    const data = request.body as CreateTodoRequest;

    if (!data.text) {
        response.status(400).json({
            error: "Text is required"
        });
        return;
    }

    const newTodo: Todo = {
        id: nextId++,
        text: data.text,
        done: false,
        category: data.category
    };

    await delay(200);

    todos.push(newTodo);

    response.status(201).json(newTodo);
});

//TOGGLE
app.post("/api/todos/:id/toggle", async (request, response) => {
    const id = Number(request.params.id);

    const todo = todos.find(t => t.id === id);

    if (!todo) {
        response.status(404).json({
            error: "Todo not found"
        });
        return;
    }

    await delay(200);

    todo.done = !todo.done;

    response.json(todo);
});

//DELETE
app.delete("/api/todos/:id", async (request, response) => {
    const id = Number(request.params.id);

    await delay(200);

    todos = todos.filter(t => t.id !== id);

    response.status(204).end();
});