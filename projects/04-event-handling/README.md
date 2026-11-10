# Phase 3.4: Svelte 5 Event Handling

## Core Concept

Svelte 5 fundamentally changes event handling by removing the `on:event` directive and deprecating `createEventDispatcher`.

1. **DOM Events:** Use standard HTML attributes like `onclick` or `oninput`.
2. **Component Events:** Treat events exactly like React—pass typed callback functions down as `$props()`.

## Typing DOM Events

When handling native DOM events inline or via a function, you must type the event object to safely access properties like `value`. TypeScript's `Event` type combined with an intersection for `currentTarget` is the standard approach.

```svelte
<script lang="ts">
  function handleInput(event: Event & { currentTarget: HTMLInputElement }) {
    // TypeScript now knows currentTarget is an input element
    console.log(event.currentTarget.value);
  }

  function handleMouse(event: MouseEvent) {
    console.log("Clicked at X:", event.clientX);
  }
</script>

<input type="text" oninput={handleInput} />
<button onclick={handleMouse}>Click Me</button>
```

## Typing Custom Component Events

Define the event signature inside your `Props` interface. This enforces that the parent component passes a function accepting the correct arguments.

```svelte
<!-- ChildComponent.svelte -->
<script lang="ts">
  interface Props {
    // Defines a custom event that emits a string
    onAction: (message: string) => void;
  }
  let { onAction }: Props = $props();
</script>

<!-- Execute the prop function directly on native DOM events -->
<button onclick={() => onAction("Action triggered!")}>Trigger</button>
```
