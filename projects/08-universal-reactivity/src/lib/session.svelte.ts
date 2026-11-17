// The .svelte.ts extension is crucial. It tells the Svelte compiler
// to process the runes inside this TypeScript file.

export class UserSession {
  // 1. Reactive class fields typed strictly
  username = $state<string | null>(null);
  role = $state<"admin" | "user" | "guest">("guest");

  // 2. Derived state living outside a component
  isAuthenticated = $derived(this.username !== null);

  // 3. Standard class methods to mutate the state
  login(name: string, userRole: "admin" | "user" = "user") {
    this.username = name;
    this.role = userRole;
  }

  logout() {
    this.username = null;
    this.role = "guest";
  }
}

// 4. Export a singleton instance so all components share the EXACT same memory reference
export const globalSession = new UserSession();
