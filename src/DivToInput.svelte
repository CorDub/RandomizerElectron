<script>
  import { tick } from "svelte";

  let {
    defaultText,
    setChoice,
    variableToAssign,
    index,
    resizeRatio,
    textColor = "white",
    baseFontSize = 24,
    label = "",
    additionalDefaultStyling = "",
    additionalLabelStyling = "",
    additionalInputStyling = "",
    alignment = "center",
    backgroundColorOnHover = "rgba(255, 255, 255, 0.3)",
    extraFunc = () => {}
  } = $props();
  let isEditing = $state(false);
  let value = $state(defaultText);
  let input = $state();
  let isHovered = $state(false);
  $inspect(value)
  $inspect(defaultText)

  async function startEditing() {    
    if (value === defaultText) {
      value = "";
    }
    isEditing = true
    await tick();
    input.focus();
  }

  function stopEditing() {
    if (value === "") {
      value = defaultText
    } else {
      setChoice(index, {[variableToAssign]: value})
    }
    isEditing = false;
    extraFunc()
    isHovered = false;
  }

  function pressEnter(event) {
    if (event.key === "Enter") {
      stopEditing()
      extraFunc()
      isHovered = false;
    } 
  }

  function ellipsis(value) {
    if (value.length > 20) {
      return value.substring(0, 20) + "..."
    } else {
      return value
    }
  }
</script>

<div class="div-to-input">
  {#if !isEditing}
    <button class={`
        default
        ${isHovered ? "hovered" : ""}
      `}
      style:font-size={`${baseFontSize * resizeRatio}px`}
      style:color={isHovered ? "white" : textColor}
      style:background-color={isHovered ? backgroundColorOnHover : ""}
      style:text-align={alignment}
      style={additionalDefaultStyling}
      onmouseenter={() => isHovered = true}
      onmouseleave={() => isHovered = false}
      onclick={() => startEditing()}>
      <div class="text">
        {value}
      </div>
    </button>
  {:else}
    <div class="deployed">
      {#if label !== ""}
        <div class="label">{label}</div>
      {/if}
      <input 
        class="input"
        type="text"
        style:font-size={`${baseFontSize * resizeRatio}px`}
        bind:value={value}
        bind:this={input}
        onblur={() =>stopEditing()}
        onkeypress={pressEnter}
        />
    </div>
  {/if}
</div>

<style>
  .div-to-input {
    width: 100%;
    display: flex;
    align-items: center;
    min-height: 0;
    max-height: 100%;
  }

  .default {
    border-radius: 15px;
    border: none;
    padding: 0.5rem;
    background-color: transparent;
    font-size: 24px;
    color: white;
    width: 100%;
    /* margin: 0.25rem; */
  }

  .default:hover {
    cursor: pointer;
    border-radius: 15px;
    background-color: rgba(255, 255, 255, 0.3);
    border: none;
    padding: 0.5rem;
    font-size: 24px;
    cursor: pointer;
  }

  .input {
    border-radius: 15px;
    background-color: rgba(255, 255, 255, 0.3);
    border: none;
    padding: 0.5rem;
    /* margin: 0.5rem; */
    font-size: 24px;
    font-family: 'Mulish', sans-serif;
    font-weight: 600;
    width: 100%;
  }

  .label {
    color: black;
    text-shadow: none;
    padding: 0 0.5rem 0 0.5rem;
  }

  .deployed {
    display: flex;
    justify-content: center;
    /* padding: 0.5rem; */
    width: 100%;
    /* margin: 0.25rem; */
  }

  .text {
    /* white-space: nowrap; */
    overflow: hidden;
    text-overflow: ellipsis;
  }
</style>