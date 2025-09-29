<script>
  import { tick } from "svelte";
  import { fade } from "svelte/transition";
  let { 
    channel, 
    setChannel, 
    channelChange,
    setChannelChange,
    connectionVisionError, 
  } = $props();
  let isEditing = $state(false);
  let newChannel = $state('');
  let inputChannel = $state();
  let isHovered = $state(false);
  let channelError = $state(false);
  let channelChanged = $state(false);

  async function startEditing(event) {
    event.stopPropagation();
    isEditing = true;
    await tick();
    inputChannel.focus();
  }

  function stopEditing() {
    setChannel(newChannel);
    setChannelChange(true);
    isEditing = false;
    isHovered = false;
    newChannel = "";
  }

  function pressEnter(event) {
    if (event.key === "Enter") {
      isEditing = false;
      isHovered = false;
      setChannelChange(true);
    }
  }

  function mouseOverWithCooldown() {
    if (channelChange) {
      return;
    } else {
      isHovered = true;
    }
  }

  $effect(() => {
    channel;
    channelChanged = true;
    setTimeout(() => {
      channelChanged = false;
    }, 1000);
  })

  $effect(() => {
    if (connectionVisionError !== "") {
      channelError = true;
      setTimeout(() => {
        channelError = false;
      }, 2300);
    }
  })

</script>

<style>
  .connection-vision {
    display: flex;
    justify-content: start;
    border-radius: 0.5rem;
    margin: 0.5rem 0.5rem 0 0.5rem;
  }

  .connection-vision:hover {
    cursor: pointer;
  }

  .connection-vision-text {
    border-radius: 15px;
    background-color: white;
    margin: 0;
  }

  .input {
    border-radius: 15px;
    background-color: white;
    padding: 0.5rem;
    outline: none;
    border: none;
    box-shadow: inset 2px 2px 5px rgba(0, 0, 0, 0.7);
    width: 100%;
    font-family: "Mulish", sans-serif;
    font-size: 16px;
    font-weight: 600;
  }

  .green-span {
    background-color: rgba(78, 194, 161, 1);
    color: white;
    padding: 0.25rem 0.5rem 0.25rem 0.5rem;
    border-radius: 15px;
  }

  .cv-not-editing {
    position: relative;
    padding: 0.5rem;
    width: 100%;
    max-height: 100%;
  }

  .cv-sliding-panel {
    position: absolute;
    background-color: rgba(78, 194, 161, 1);
    border-radius: 15px;
    transform: scaleY(0);
    transform-origin: bottom;
    transition: transform 0.2s ease;
    width: 100%;
    height: 100%;
    top: 0px;
    left: 0px;
    color: white;
  }

  .cv-sliding-panel.hovered {
    transform: scaleY(1);
  }

  .cvsp-text {
    padding: 0.5rem;
    margin: 0;
  }

  .cv-sliding-panel-left {
    position: absolute;
    background-color: rgba(78, 194, 161, 1);
    border-radius: 15px;
    transform: scaleX(0);
    transform-origin: left;
    transition: transform 0.2s ease;
    width: 100%;
    height: 100%;
    top: 0px;
    left: 0px;
    color: white;
    z-index: 3;
  }

  .cv-sliding-panel-left.changed {
    transform: scaleX(1);
  }

  .cv-error {
    position: absolute;
    background-color: red;
    border-radius: 15px;
    transform: scale(0, 0);
    transform-origin: top right;
    transition: transform 0.2s ease;
    top: 0px;
    left: 0px;
    color: white;
    z-index: 3;
  }

  .cv-error.deployed {
    transform: scale(1, 1);
  }

</style>

<!-- svelte-ignore a11y_click_events_have_key_events -->
<!-- svelte-ignore a11y_no_static_element_interactions -->
<div class="connection-vision"
  onclick={() => startEditing(event)}
  in:fade={{duration: 100}}>
  {#if !isEditing}
    <div class="cv-not-editing"
      onmouseenter={() => mouseOverWithCooldown()}
      onmouseleave={() => isHovered = false}>
      {#if channel===""}
        <p class="connection-vision-text">
          Not connected
        </p>
      {:else}
        <p class="connection-vision-text">
          {#if channelChange && !connectionVisionError}
            Connecting...
          {:else if channelChange && connectionVisionError}
            <span style:color={"white"}>{connectionVisionError}</span>
          {:else}
            Connected to <span class="green-span">{channel}'s</span> channel
          {/if}
        </p>
      {/if}
      <div class={`
        cv-sliding-panel
        ${isHovered ? "hovered" : ""}
        `}>
        <p class="cvsp-text">Change channel?</p>
      </div>
      <div class={`
      cv-sliding-panel-left
      ${channelChanged ? "changed" : ""}
      `}>
        <p class="cvsp-text">Successfully joined {channel}</p>
      </div>
      <div class={`
        cv-error
        ${channelError ? "deployed" : ""}
        `}>
        <p class="cvsp-text">{connectionVisionError}</p>
      </div>
    </div>
  {:else} 
    <input 
      type="text"
      bind:value={newChannel}
      bind:this={inputChannel}
      class="input"
      onblur={() => stopEditing()}
      onkeypress={pressEnter}
      />
  {/if}
</div>