<script lang="ts">
  // Import the exact same singleton instance
  import { globalSession } from "../lib/session.svelte";
</script>

<nav>
  <div class="logo">My Portfolio</div>

  <div class="user-info">
    <!-- Reacts instantly when globalSession properties mutate anywhere in the app -->
    {#if globalSession.isAuthenticated}
      <span
        >Welcome, <strong>{globalSession.username}</strong>
        <span class="badge {globalSession.role}">{globalSession.role}</span
        ></span
      >
      <button onclick={() => globalSession.logout()}>Logout</button>
    {:else}
      <span>Guest User</span>
    {/if}
  </div>
</nav>

<style>
  nav {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 1rem 2rem;
    background: #1e293b;
    color: white;
  }
  .logo {
    font-weight: bold;
    font-size: 1.2rem;
  }
  .user-info {
    display: flex;
    align-items: center;
    gap: 1rem;
  }
  button {
    padding: 0.4rem 0.8rem;
    cursor: pointer;
    background: #ef4444;
    color: white;
    border: none;
    border-radius: 4px;
  }
  .badge {
    padding: 0.2rem 0.5rem;
    border-radius: 99px;
    font-size: 0.75rem;
    text-transform: uppercase;
    margin-left: 0.5rem;
  }
  .badge.admin {
    background: #f59e0b;
    color: black;
  }
  .badge.user {
    background: #3b82f6;
  }
</style>
