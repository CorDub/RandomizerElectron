<script>
  import { fade } from 'svelte/transition';
  let { 
    isChatVoting, 
    setChatVoting,
    setChoice,
    choices
   } = $props();
  let spanActivated = $state();
  let spanDeactivated = $state();
  let buttonHovered = $state(false);

  function changeState() {
    buttonHovered = false;
    if (isChatVoting) {
      spanActivated.style.opacity = "0";
    } else {
      spanDeactivated.style.opacity = "0";
    }

    setTimeout(() => {
      for (let i = 0; i < choices.length; i++) {
        setChoice(i, {"squares": 3})
      }
      setChatVoting(!isChatVoting)
    }, 200);
  }
</script>

<style>
  .sbb-enveloppe {
    display: flex;
  }

  .sliding-bottom-button {
    position: relative;
    width: 100%;
    height: 100%;
    display: flex;
    justify-content: start;
    align-items: center;
    border-radius: 15px;
    padding: 0.25rem 0.5rem 0rem 0.5rem;
  }

  .state {
    background-color: white;
    border-radius: 15px;
    padding: 0.5rem;
    text-align: start;
    display: flex;
    justify-content: start;
    align-items: center;
    width: 100%;
    transition: width 0.2s ease;
  }

  .fade-word {
    display: inline-block;
    opacity: 1;
    transition: opacity 0.5s ease;
  }

  .activated {
    background-color: #4ec2a1;
    color: white;
    border-radius: 15px;
    padding: 0.25rem 0.5rem 0.25rem 0.5rem;
  }

  .deactivated {
    background-color: #c45463;
    color: white;
    border-radius: 15px;
    padding: 0.25rem 0.5rem 0.25rem 0.5rem;
  }

  .button {
    z-index: 1;
    transition: 
      transform 0.2s ease,
      border 0.2s ease,
      background-color 0.2s ease;
    position: absolute;
    border-radius: 15px;
    background-color: white;
    padding: 0.5rem;
    text-align: start;
    transform: scaleY(0);
    transform-origin: bottom;
    top: 0.5rem;
    left: 0.5rem;
    right: 0.5rem;
  }

  .button-text {
    margin: 0;
  }

  .hovered {
    transform: scaleY(1);
    cursor: pointer;
  }

  .activate {
    background-color: #4ec2a1;
    color: white;
  }

  .deactivate {
    background-color: #c45463;
    color: white;
  }
</style>

<!-- svelte-ignore a11y_no_static_element_interactions -->
<div class="sbb-enveloppe">
  <div class="sliding-bottom-button"
    onmouseenter={() => buttonHovered = true}
    onmouseleave={() => buttonHovered = false}
    role="button"
    tabindex='0'>
    <div class="state">
      Chat vote&nbsp;
      {#if isChatVoting}
        <span class="fade-word activated" 
          bind:this={spanActivated}
          in:fade={{duration: 500}}
          >activated&nbsp;</span>
      {:else}
        <span class="fade-word deactivated" 
          bind:this={spanDeactivated}
          in:fade={{duration: 500}}
          >deactivated&nbsp;</span>
      {/if}
    </div>
    <!-- svelte-ignore a11y_click_events_have_key_events -->
    <div class={`
      button
      ${buttonHovered ? "hovered" : ""}
      ${isChatVoting ? "deactivate" : "activate"}
      `}
      onclick={() => changeState()}>
      <p class="button-text">
        {isChatVoting ? "Deactivate chat vote?" : "Activate chat vote?"}
      </p>
    </div>
  </div>
</div>