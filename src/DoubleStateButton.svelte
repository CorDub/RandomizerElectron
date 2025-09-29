<script>
  let {
    buttonText,
    extraInfo,
    clickFunction,
    resizeRatio
  } = $props();

  let isHovered = $state(false);

  function buttonClicked() {
    isHovered = false;
    clickFunction();
  }

</script>

<!-- svelte-ignore a11y_no_static_element_interactions -->
<!-- svelte-ignore a11y_no_static_element_interactions -->
<!-- svelte-ignore a11y_click_events_have_key_events -->
<div class="double-state-button"
  onmouseenter={() => isHovered = true}
  onmouseleave={() => isHovered = false}
  onclick={() => buttonClicked()}>
  <div class="button-proper">
    <p
      style:font-size={`${16 * resizeRatio}px`}>
      {@html buttonText}
    </p>
    <div class={`
      sliding-info
      ${isHovered ? "open" : ""}`}>
      <p style:font-size={`${16 * resizeRatio}px`}>{extraInfo}</p>
    </div>
  </div>
</div>

<style>
  .double-state-button {
    width: auto;
    height: auto;
  }

  .double-state-button p {
    margin: 0;
    color: black;
    text-shadow: none;
  }

  .button-proper {
    height: 100%;
    width: 100%;
    padding: 0.5rem;
    position: relative;
  }

  :global(.blue-span) {
    background-color: rgba(1, 171, 199, 1);
    color: white;
    padding: 0.25rem 0.5rem 0.25rem 0.5rem;
    border-radius: 15px;
  }

  .sliding-info {
    position: absolute;
    z-index: 1;
    padding: 0.5rem;
    left: 0;
    bottom: 0;
    transform: scaleY(0);
    width: calc(100% - 2rem);
    transform-origin: bottom;
    background-color: rgba(1, 171, 199, 1);
    transition: transform 0.2s ease;
    border-radius: 15px;
  }

  .sliding-info p {
    color: white;
  }

  .sliding-info.open {
    transform: scaleY(1);
    cursor: pointer;
  }
</style>