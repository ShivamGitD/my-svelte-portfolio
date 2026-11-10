<script lang="ts">
  // 1. Define props with custom event callback
  interface Props {
    moduleName: string;
    onStart: (module: string) => void;
    onReset: () => void;
  }

  let { moduleName, onStart, onReset }: Props = $props();
</script>

<div class="panel">
  <h3>Module: {moduleName}</h3>
  <div class="buttons">
    <button class="primary" onclick={() => onStart(moduleName)}>
      Start Module
    </button>
    <button class="secondary" onclick={onReset}> Reset </button>
  </div>
</div>

<style>
  .panel {
    border: 1px solid #444;
    padding: 1.5rem;
    border-radius: 8px;
    margin-top: 1rem;
  }
  .buttons {
    display: flex;
    gap: 1rem;
    margin-top: 1rem;
  }
  button {
    padding: 0.5rem 1rem;
    cursor: pointer;
    border: none;
    border-radius: 4px;
    font-weight: bold;
  }
  .primary {
    background: #3b82f6;
    color: white;
  }
  .secondary {
    background: #6b7280;
    color: white;
  }
</style>
