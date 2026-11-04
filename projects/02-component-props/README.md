# Phase 3.2: Svelte 5 Component Props ($props)

## Core Concept

Svelte 5 replaces `export let` with the `$props()` rune. You define the exact shape of your component's inputs using TypeScript interfaces, ensuring the parent component passes the correct data types.

## Standard Interface Implementation

Destructure `$props()` and apply an interface to type incoming data strictly. This allows you to set default values directly during destructuring.

```svelte
<script lang="ts">
  interface Props {
    username: string;
    role?: "admin" | "developer" | "guest"; // Optional prop
    yearsActive?: number;
  }

  // Extract props and assign default values
  let { username, role = "guest", yearsActive = 0 }: Props = $props();
</script>
```

## Typing Functions as Props

Event handling in Svelte 5 relies on passing functions as props instead of `createEventDispatcher`.

```svelte
<script lang="ts">
  interface Props {
    onUpdate: (newStatus: string) => void;
  }
  let { onUpdate }: Props = $props();
</script>
```
