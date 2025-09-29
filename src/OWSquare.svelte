<script>
  import { fade } from "svelte/transition";
  let { isVisible, winner } = $props();
</script>

<style>
  .owsquare {
    height: 15px;
    width: 10px;
    border: 1px solid white;
    border-radius: 15px;
    margin: 0.1rem;
  }

  .winner {
    height: 15px;
    width: 10px;
    border-radius: 15px;
    margin: 0.1rem;
    border: 1px solid white;
    background-color: white;
  }
</style>

{#if isVisible}
  <div class={winner ? "winner" : "owsquare"}
    transition:fade={{ duration: 200}}>
  </div>
{/if}