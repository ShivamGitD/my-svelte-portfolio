# Phase 3.7: Svelte 5 Snippets (Replacing Slots)

## Core Concept

Svelte 5 completely deprecates `<slot>` in favor of `{#snippet}` and `{@render}`. Snippets are reusable blocks of markup that can be defined anywhere in your template and rendered multiple times. Most importantly, because snippets are just passed as standard component props, they enjoy complete TypeScript safety—fixing one of the biggest drawbacks of Svelte 4 slots.

## Defining and Rendering Local Snippets

You can create a snippet to avoid repeating markup within the same file.

```svelte
{#snippet badge(text: string, color: string)}
  <span style="background: {color}; padding: 4px; border-radius: 4px;">
    {text}
  </span>
{/snippet}

<!-- Rendering the snippet -->
{@render badge("TypeScript", "blue")}
{@render badge("Rust", "orange")}
```

## Typing Snippets as Props

To pass a snippet to a child component, define it in the child's `Props` interface using the `Snippet` type imported from `svelte`. If the snippet requires arguments, pass them as a tuple generic (e.g., `Snippet<[string, number]>`).

```svelte
<!-- ChildComponent.svelte -->
<script lang="ts">
  import type { Snippet } from "svelte";

  interface Props {
    // The default content between the component's tags is passed as 'children'
    children: Snippet;
    // A named snippet requiring a string argument
    footerAction: Snippet<[string]>;
  }
  let { children, footerAction }: Props = $props();
</script>

<div>
  <main>{@render children()}</main>
  <footer>{@render footerAction("Save")}</footer>
</div>
```
