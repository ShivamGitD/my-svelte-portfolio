# Phase 3.1: Svelte 5 State Runes ($state)

## Core Concept
Svelte 5 shifts away from compiler-magic `let` declarations to explicit reactivity using Runes. The `$state` rune acts as the reactive primitive. By applying Phase 2 TypeScript fundamentals (Generics and Interfaces), we enforce strict memory shapes for all reactive variables.

## Typing Primitives
For simple assignments, TypeScript infers the type automatically. Explicit typing is only necessary when a primitive might initially be undefined or change its strict type later.

```svelte
<script lang="ts">
  // Inferred as number
  let counter = $state(0);
  
  // Explicitly typed using generics (preferred for union types)
  let status = $state<'idle' | 'loading' | 'success'>('idle');
</script>
```

## Complex Data Structures (Interfaces & Generics)
When dealing with objects, arrays, or API responses, leverage your custom interfaces passed as Generics to the `$state<T>` function. This prevents structural mutations and guarantees type safety in the markup.

```svelte
<script lang="ts">
  interface User {
    id: string;
    username: string;
    lastActive: Date;
  }

  // Type: User | null. Explicit generic required since initial state is null.
  let currentUser = $state<User null |>(null);

  // Type: User[]. Array of typed objects.
  let activeUsers = $state<User[]>([]);
</script>
```
