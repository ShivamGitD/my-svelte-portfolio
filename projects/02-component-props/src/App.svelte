<script lang="ts">
  import DevCard from "./components/DevCard.svelte";

  // state managed in the parent
  let notification = $state<string>("");

  // Function pass down as a prop
  function handleHire(devName: string): void {
    notification = `Successfully set hire request to ${devName}!`;
    setTimeout(() => (notification = ""), 3000);
  }
</script>

<main>
  <h1>Frontend Roster</h1>

  {#if notification}
    <p class="toast">{notification}</p>
  {/if}

  <!-- Typescript enforces passing 'name', 'skills', and 'onHire' -->
  <DevCard
    name="Shivam"
    skills={["TypeScript", "Svelte 5", "Rust"]}
    isAvailable={true}
    onHire={handleHire}
  />

  <DevCard
    name="Storm"
    skills={["React", "CSS"]}
    isAvailable={false}
    onHire={handleHire}
  />
</main>

<style>
  main {
    max-width: 600px;
    margin: 0 auto;
    padding: 2rem;
    font-family: system-ui;
  }
  .toast {
    background: #4ade80;
    color: #000;
    padding: 0.5rem;
    border-radius: 4px;
  }
</style>
