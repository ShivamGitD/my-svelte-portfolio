# Phase 3.9: Svelte 5 DOM & Component Bindings (`bind:this`)

## Core Concept

The `bind:this` directive gives you a direct reference to a rendered DOM node (like `<input>` or `<canvas>`) or an instance of a child Svelte component.

Because the element does not exist in the DOM until the component mounts, the bound variable is always `undefined` initially. TypeScript enforces this, requiring you to use optional chaining (`?.`) or null checks before accessing properties or methods.

## Typing DOM Element References

Use TypeScript's built-in DOM interfaces (`HTMLInputElement`, `HTMLCanvasElement`, `HTMLDivElement`, etc.) to strictly type element references.

```svelte
<script lang="ts">
  // Initialized as undefined until the DOM mounts
  let inputEl = $state<HTMLInputElement>();

  function focusInput(): void {
    // Optional chaining prevents runtime errors if called before mount
    inputEl?.focus();
    inputEl?.select();
  }
</script>

<input bind:this={inputEl} type="text" />
<button onclick={focusInput}>Focus Input</button>
```

## Typing Component Instances

In Svelte 5, components are compiled as functions rather than classes. To strictly type a bound child component instance and get autocomplete for its exported methods, use TypeScript's `ReturnType<typeof ChildComponent>` utility type.

```svelte
<!-- Parent.svelte -->
<script lang="ts">
  import ChildComponent from "./ChildComponent.svelte";

  // Strictly types the component's exported API
  let childRef = $state<ReturnType<typeof ChildComponent>>();

  function triggerChild(): void {
    childRef?.reset();
  }
</script>

<ChildComponent bind:this={childRef} />
```
