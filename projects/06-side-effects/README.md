# Phase 3.6: Svelte 5 Side Effects ($effect)

## Core Concept

The `$effect` rune executes code _after_ the component has rendered and the DOM has been updated. It automatically tracks any `$state` or `$derived` variables used inside it and re-runs whenever they change. It effectively replaces Svelte 4's `onMount`, `afterUpdate`, `onDestroy`, and reactive statements used for side effects.

## When to Use $effect

Use `$effect` only when you need to step outside Svelte's reactive rendering loop. Common use cases include:

1. Manually manipulating the DOM (e.g., focusing an element, drawing to a `<canvas>`, or initializing external libraries like Chart.js).
2. Synchronizing state with external systems like `localStorage` or browser APIs.
3. Setting up subscriptions, intervals, or global event listeners.

## The Cleanup Function

If your effect creates something that needs to be torn down (like a timer or an event listener), you can return a cleanup function. This function runs immediately before the effect re-runs, and also when the component unmounts.

```svelte
<script lang="ts">
  let seconds = $state(0);

  $effect(() => {
    // Setup
    const interval = setInterval(() => {
      seconds += 1;
    }, 1000);

    // Cleanup: Returns a function to clear the interval
    return () => clearInterval(interval);
  });
</script>
```

## TypeScript Considerations

`$effect` itself does not return a typed value for the markup. However, when using `$effect` to interact with browser APIs (like `localStorage` or `window`), ensure you are strictly typing the parsed data entering or leaving your Svelte state.
