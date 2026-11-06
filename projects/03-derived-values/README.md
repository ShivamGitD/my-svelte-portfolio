# Phase 3.3: Svelte 5 Derived Values ($derived)

## Core Concept

Svelte 5 introduces the `$derived` rune to calculate values based on existing `$state`. It automatically tracks dependencies and recalculates only when those specific `$state` variables change. It replaces Svelte 4's `$: variable = ...` reactive statements.

## Basic Inference vs. Explicit Typing

TypeScript automatically infers the return type of a `$derived` calculation. However, explicitly typing it is highly recommended when transforming complex data structures to prevent unexpected type coercion.

```svelte
<script lang="ts">
  let basePrice = $state(100);

  // Inferred as number
  let tax = $derived(basePrice * 0.18);

  // Explicitly typed as string
  let displayPrice: string = $derived(`₹${basePrice + tax}`);
</script>
```

## Deriving Complex Types (Arrays and Objects)

When filtering or mapping over `$state` arrays, apply your TypeScript interfaces to the `$derived` variable to guarantee the resulting data structure remains consistent.

```svelte
<script lang="ts">
  interface Task {
    id: number;
    title: string;
    completed: boolean;
  }

  let tasks = $state<Task[]>([]);

  // Enforces that the derived value is an array of Task objects
  let pendingTasks: Task[] = $derived(tasks.filter((t) => !t.completed));
</script>
```
