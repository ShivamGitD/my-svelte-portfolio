# Phase 3.8: Svelte 5 Universal Reactivity (.svelte.ts)

## Core Concept

In Svelte 4, sharing state across multiple components required using the Context API or special Store primitives (`writable`, `readable`). Svelte 5 introduces **Universal Reactivity**. You can now use the `$state` and `$derived` runes directly inside standard JavaScript/TypeScript files by appending the `.svelte.ts` extension.

This allows you to write vanilla TypeScript classes or objects that are deeply reactive, serving as a complete and type-safe replacement for Svelte Stores.

## Using Classes for Global State

The cleanest way to manage shared state (like authentication, themes, or data fetched from your future Rust backend) is by using a TypeScript class. When you use `$state` on class properties, any component importing an instance of that class will react automatically to changes.

```typescript
// auth.svelte.ts
export class AuthState {
  // These properties are globally reactive
  user = $state<{ name: string } | null>(null);
  isLoggedIn = $derived(this.user !== null);

  login(name: string) {
    this.user = { name };
  }
}

// Export a singleton instance to be shared across the app
export const auth = new AuthState();
```

## Using Plain Objects

You can also export a plain `$state` object directly.

```typescript
// settings.svelte.ts
export const settings = $state({
  theme: "dark",
  notificationsEnabled: true,
});
```
