<script lang="ts">
  // 1. Define the strict shapes of the props
  interface Props {
    name: string;
    skills: string[];
    isAvailable?: boolean;
    onHire: (devName: string) => void;
  }

  // 2. Destructure $props() and apply default values
  let { name, skills, isAvailable = false, onHire }: Props = $props();
</script>

<article class="card" class:available={isAvailable}>
  <h2>{name} {isAvailable ? "🟢" : "🔴"}</h2>

  <div class="skills">
    {#each skills as skill}
      <span class="badge">{skill}</span>
    {/each}
  </div>

  <button disabled={!isAvailable} onclick={() => onHire(name)}>
    {isAvailable ? "Hire now" : "Unavailable"}
  </button>
</article>

<style>
  .card {
    border: 1px solid #444;
    padding: 1rem;
    border-radius: 8px;
    margin-bottom: 1rem;
  }
  .available {
    border-color: #4ade80;
  }
  .badge {
    background: #333;
    padding: 0.25rem 0.5rem;
    border-radius: 4px;
    font-size: 0.875rem;
    margin-right: 0.5rem;
  }
  button {
    margin-top: 1rem;
    padding: 0.5rem 1rem;
    cursor: pointer;
  }
</style>
