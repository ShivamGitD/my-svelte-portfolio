# Phase 3.5: Svelte 5 Async Blocks

## Core Concept

The `{#await}` block natively resolves JavaScript Promises directly in your markup without requiring local state variables to track `isLoading` or `hasError`. By combining this with strict TypeScript `Promise<T>` return types in your script block, the resolved data passed into the `{:then}` block inherits complete type safety.

## Typing Promises

Always explicitly define what an asynchronous function will resolve to using the `Promise<T>` generic. Svelte's compiler uses this generic to type the variables exposed in your HTML.

```svelte
<script lang="ts">
  interface UserData {
    id: number;
    username: string;
  }

  // Strictly defining the return shape of the asynchronous operation
  async function fetchUser(): Promise<UserData> {
    const res = await fetch("/api/user");
    if (!res.ok) throw new Error("Failed to fetch user");
    return await res.json();
  }

  let userPromise = $state(fetchUser());
</script>

<!-- The markup block automatically handles the Promise lifecycle -->
{#await userPromise}
  <p>Loading...</p>
{:then user}
  <!-- TypeScript knows 'user' is of type UserData -->
  <p>Welcome, {user.username}!</p>
{:catch error}
  <p>Error: {error.message}</p>
{/await}
```
