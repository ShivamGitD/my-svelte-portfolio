---
title: Svelte Overview & Tutorial
tags:
  - svelte
  - frontend
  - web-dev
  - typescript
---
# Svelte Overview & Tutorial

Svelte is a modern compiler-driven framework for building web user interfaces. You write declarative components using HTML, CSS, and JavaScript or TypeScript; Svelte's compiler compiles them into lean, optimized JavaScript.

---

## ==🟠Svelte Overview==

### Key Points

- **Compiler-driven:** Svelte components are compiled ahead of time rather than interpreted via a heavy browser runtime.
- **Flexible Scope:** Powers standalone components or full-stack web applications via **SvelteKit**.
- **Try it out:** Use the online [Svelte Playground](https://svelte.dev/playground) or StackBlitz.
- **Core Concept:** Components define functions, handle events, and scope styles in `<style>` blocks with full TypeScript support (`lang="ts"`).

#### `App.svelte`

```svelte
<script lang="ts">
	function greet(): void {
		alert('Welcome to Svelte!');
	}
</script>

<button onclick={greet}>click me</button>

<style>
	button {
		font-size: 2em;
	}
</style>
```

> [!example] Expected Output
> Renders a large "click me" button. Clicking triggers an alert dialog with "Welcome to Svelte!".

> [!cite] References
> - [Overview • Svelte Docs](https://svelte.dev/docs/svelte/overview)

---

## ==🟠Getting Started==

The official docs recommend **SvelteKit** as the default starting point. Powered by Vite, SvelteKit provides file-based routing, SSR, and production optimizations.

### Quick Start

```bash
npx sv create myapp
cd myapp
npm install
npm run dev
```

> [!example] Expected Output
> After answering setup prompts, your project is scaffolded and the development server starts at a local URL (e.g., `http://localhost:5173/`).

### Alternatives & Tooling

- **Svelte with Vite:** Run `npm create vite@latest` and choose the Svelte template.
- **Code Diagnostics:** Run `npx sv check` to typecheck and validate `.svelte` files.

> [!cite] References
> - [Getting started • Svelte Docs](https://svelte.dev/docs/svelte/getting-started)

---

## ==🟠`.svelte` Component Files==

Svelte components combine script logic, markup, and styling in `.svelte` files.

### Component Structure

- **`<script>`:** Executes when component instances mount. Supports TypeScript (`lang="ts"`).
- **`<script module>`:** Evaluated once when the module first loads.
- **`<style>`:** CSS scoped automatically to the component.

#### `MyComponent.svelte`

```svelte
<script lang="ts">
	let greeting: string = 'Hello, Svelte!';
</script>

<p>{greeting}</p>

<style>
	p {
		color: burlywood;
	}
</style>
```

> [!example] Expected Output
> Renders a paragraph containing "Hello, Svelte!" in burlywood color.

> [!cite] References
> - [.svelte files • Svelte Docs](https://svelte.dev/docs/svelte/svelte-files)

---

## ==🟠`.svelte.js` and `.svelte.ts` Modules==

Svelte supports `.svelte.js` and `.svelte.ts` modules for extracting reusable reactive logic using runes.

### When to Use Them

- Encapsulate reactive state or shared logic across multiple components.
- Version: Introduced in Svelte 5.

> [!cite] References
> - [.svelte.js and .svelte.ts files • Svelte Docs](https://svelte.dev/docs/svelte/svelte-js-files)

---

## ==🟠Tutorial — Welcome to Svelte==

Svelte enables declarative UI development without virtual DOM overhead.

#### `App.svelte`

```html
<h1>Welcome!</h1>
```

> [!example] Expected Output
> Displays top-level heading: "Welcome!".

> [!cite] References
> - [Welcome to Svelte • Tutorial](https://svelte.dev/tutorial/svelte/welcome-to-svelte)

---

## ==🟠What are Runes==

Runes are `$`-prefixed symbols instructing the Svelte compiler how to handle reactivity.

### Core Runes Breakdown

1. `$state` - Declares reactive state.
2. `$derived` - Creates computed values.
3. `$effect` - Manages side effects.
4. `$props` - Accepts component inputs.
5. `$bindable` - Two-way binding.
6. `$inspect` - Debugging state.

> [!cite] References
> - <u><span style="color: blue;">[What are runes? • Svelte Docs](https://svelte.dev/docs/svelte/what-are-runes)</span></u>

---

## ==🟠$state==

The `$state` rune is used in Svelte 5 to create **reactive state**, ensuring that your user interface automatically updates when values change. `$state` variables are standard TypeScript variables rather than special wrapper objects, and can be updated using normal assignment operators.

### 1. Basic State & Usage

#### <u><span style="color: blue;">[[Counter.svelte]]</span></u>

```svelte
<script lang="ts">
	let count: number = $state(0);

	function increment(): void {
		count += 1;
	}
</script>

<button onclick={increment}>
	clicks: {count}
</button>
```

> [!example] Expected Output
> Renders a button showing "clicks: 0". Clicking increments the counter and updates the UI reactively.

---

### 2. Deep State & Proxies

When `$state` is initialized with an array or a simple object, Svelte returns a deeply reactive state proxy. Proxies allow Svelte to execute code whenever properties are read or written, including array mutating methods like `array.push(...)`, triggering granular UI updates.

- **Recursion:** State is proxified recursively until Svelte encounters something other than an array or simple object.
- **Destructuring Caveat:** Destructuring a reactive value breaks reactivity on those specific references because they are evaluated strictly at the point of destructuring.

#### <u><span style="color: blue;">[[DeepStateDemo.svelte]]</span></u>

```svelte
<script lang="ts">
	let todos: { id: number; text: string; done: boolean }[] = $state([
		{ id: 1, text: 'Learn Svelte 5', done: false },
		{ id: 2, text: 'Master Runes', done: false }
	]);

	function addTodo(): void {
		todos.push({ id: todos.length + 1, text: 'New Todo', done: false });
	}

	function toggleTodo(index: number): void {
		todos[index].done = !todos[index].done;
	}
</script>

<ul>
	{#each todos as todo, index}
		<li>
			<input type="checkbox" checked={todo.done} onchange={() => toggleTodo(index)} />
			<span style={todo.done ? 'text-decoration: line-through;' : ''}>{todo.text}</span>
		</li>
	{/each}
</ul>

<button onclick={addTodo}>Add Todo</button>
```

> [!example] Expected Output
> Renders a list of todos. Toggling checkboxes strikes through completed items reactively, and clicking "Add Todo" appends a new item.

---

### 3. Classes

Class instances are not proxied automatically. You can use `$state` in class fields (both public and private) or as the first assignment to a property immediately inside the constructor.

- **`this` Context:** Standard methods called directly from event handlers (e.g., `onclick={todo.reset}`) can suffer from incorrect `this` bindings. Use an inline arrow function (`onclick={() => todo.reset()}`) or arrow function properties.

#### <u><span style="color: blue;">[[TodoModel.svelte]]</span></u>

```svelte
<script lang="ts">
	class TodoItem {
		done = $state(false);
		text = $state('');

		constructor(text: string) {
			this.text = text;
		}

		reset = (): void => {
			this.text = '';
			this.done = false;
		};
	}

	let item = new TodoItem('Sample Task');
</script>

<p>Task: {item.text} - Done: {item.done ? 'Yes' : 'No'}</p>
<button onclick={() => item.reset()}>Reset</button>
```

> [!example] Expected Output
> Renders task description and completion status with a reset button.

---

### 4. Built-in Classes

Svelte provides reactive implementations of built-in structures like `Set`, `Map`, `Date`, and `URL`, which can be imported from `svelte/reactivity`.

---

### 5. `$state.raw`

- **Purpose:** Used when deep reactivity on objects and arrays is unnecessary, helping optimize performance for large structures that you do not plan to mutate granularly.
- **Constraint:** State declared with `$state.raw` cannot be mutated in place; it must be **reassigned** entirely (e.g., `items = [...items, newItem]`).

#### <u><span style="color: blue;">[[RawStateDemo.svelte]]</span></u>

```svelte
<script lang="ts">
	let items: number[] = $state.raw([1, 2, 3]);

	function addItem(): void {
		items = [...items, items.length + 1];
	}
</script>

<p>Items: {items.join(', ')}</p>
<button onclick={addItem}>Add Item</button>
```

> [!example] Expected Output
> Renders a comma-separated list of items and updates reactively upon reassignment.

---

### 6. `$state.snapshot`

- **Purpose:** Takes a static, non-reactive snapshot of a deeply reactive `$state` proxy.
- **Use Case:** Useful when passing state data to external libraries or built-in APIs that do not expect or understand proxies, such as `structuredClone`.

---

### 7. `$state.eager`

- **Purpose:** Ensures state changes are reflected in the UI immediately, bypassing synchronization delays that can happen during asynchronous operations (like `await` expressions). Use sparingly.

---

### 8. Passing State into Functions & Across Modules

- **Getters / Accessor Functions:** Because JavaScript passes arguments by value, functions need getter functions (e.g., `() => count`) to dynamically track state updates.
- **Across Modules:** You can declare state inside `.svelte.js` and `.svelte.ts` files, but you cannot directly reassign exported state across files due to compiler signal transformations.

> [!cite] References
> - <u><span style="color: blue;">[$state • Svelte Docs](https://svelte.dev/docs/svelte/$state)</span></u>

---

## ==🟠Tutorial — State==

Svelte reactivity is powered by `$state`.

#### <u><span style="color: blue;">[[App.svelte]]</span></u>

```svelte
<script lang="ts">
	let count: number = $state(0);

	function increment(): void {
		count += 1;
	}
</script>

<button onclick={increment}>
	Clicked {count}
	{count === 1 ? 'time' : 'times'}
</button>
```

> [!example] Expected Output
> Renders "Clicked 0 times". Clicking increments the counter.

---

## ==🟠Tutorial — Deep State==

Svelte's reactivity extends deeply into arrays and objects using Proxies.

#### <u><span style="color: blue;">[[App.svelte]]</span></u>

```svelte
<script lang="ts">
	let numbers: number[] = $state([1, 2, 3, 4]);

	function addNumber(): void {
		numbers.push(numbers.length + 1);
	}
</script>

<p>{numbers.join(' + ')} = ...</p>

<button onclick={addNumber}>
	Add a number
</button>
```

> [!example] Expected Output
> Renders `1 + 2 + 3 + 4 = ...` and appends numbers when clicked.

---

## ==🟠$derived Rune In-Depth==

The `$derived` rune is used to declare state that depends on other state variables (such as those created with `$state` or `$props`). It replaces Svelte 4 reactive statements (`$: doubled = count * 2`).

### Key Points

- **Pure Expressions:** Expressions inside `$derived(...)` must be pure and free of side effects.
- **Lazy Evaluation:** Uses a push-pull model where derived values are lazily recalculated only when read.
- **Complex Logic:** Use `$derived.by` when multi-line computations, loops, or conditionals are needed.
- **Topic Link:** <u><span style="color: blue;">[$derived • Svelte Docs](https://svelte.dev/docs/svelte/$derived)</span></u>

#### <u><span style="color: blue;">[[DerivedBasic.svelte]]</span></u>

```svelte
<script lang="ts">
	let count: number = $state(0);
	let doubled: number = $derived(count * 2);
</script>

<button onclick={() => count++}>
	Clicks: {count}, Doubled: {doubled}
</button>
```

> [!example] Expected Output
> Renders a button showing click count and doubled value. Clicking increments count and automatically updates doubled.

---

### Complex Logic with `$derived.by`

#### <u><span style="color: blue;">[[DerivedSum.svelte]]</span></u>

```svelte
<script lang="ts">
	let numbers: number[] = $state([1, 2, 3, 4]);

     let total: number = $derived.by(() => {
		let sum: number = 0;
		for (const n of numbers) {
			sum += n;
		}
		return sum;
	});
</script>

<p>Total: {total}</p>
```

> [!example] Expected Output
> Renders "Total: 10".

> [!cite] References
> - <u><span style="color: blue;">[$derived • Svelte Docs](https://svelte.dev/docs/svelte/$derived)</span></u>
