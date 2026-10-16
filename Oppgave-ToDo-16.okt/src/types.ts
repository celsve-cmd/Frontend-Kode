//Typer og funksjonstyper

export type Category = "home" | "work" | "shopping";

export type Todo = {
    id: number;
    text: string;
    done: boolean;
    category: Category;
};

// export type isDone = (todo: Todo) => boolean;

// Funksjonstyper – slik vi lærte på onsdag og torsdag
/* NB! Mapper og Func er egentlig det samme, 
men vi har valgt å bruke to forskjellige navn for å gjøre 
det tydeligere hva slags funksjon det er snakk om.*/ 

export type Predicate<T> = (value: T) => boolean;

export type Mapper<T, U> = (value: T) => U;

export type Func<T, U> = (value: T) => U;