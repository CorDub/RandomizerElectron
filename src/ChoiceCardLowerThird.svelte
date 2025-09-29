<script>
  import AdaptiveGrid from "./AdaptiveGrid.svelte";
  import CloseButton from "./CloseButton.svelte"; 
  import { calcResizeRatio } from "./utils";
  import DivToInput from "./DivToInput.svelte";
  import IconSettings from "./IconSettings.svelte";
  import { toggleSettingsOpen } from "./utils";
  import ChoiceCardSettings from "./ChoiceCardSettings.svelte";

  let { 
    choice, 
    index,
    setChoice, 
    deleteChoice,
    totalVotes,
    isCounting,
    setWinner,
    choosingWinner,
    widthChoiceCard,
    isChatVoting,
    resetWinningStatuses,
    setWinnerImage,
    displayMode
  } = $props();

  let isHovered = $state(false);
  let containerWidth = $state();
  let containerHeight = $state();
  let inside = $state();
  let resizeRatio = $state(1);
  $effect(() => {
    if (inside) {
      let threshold = inside.scrollHeight * inside.scrollWidth;
      resizeRatio = calcResizeRatio(containerWidth, containerHeight, threshold, 0.9);
    }
  });

  let isDeployed = $state(false);
  function setDeployed() {
    isDeployed = !isDeployed
  }

  let isSettingsOpen = $state(false);

  function openSettings() {
    isSettingsOpen = toggleSettingsOpen(isSettingsOpen);
    isDeployed = !isDeployed;
  }

  $inspect(isDeployed);
</script>

<!-- svelte-ignore a11y_no_static_element_interactions -->
<!-- svelte-ignore a11y_click_events_have_key_events -->
<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
<div class={`
  choicecard-l3rd 
  ${isDeployed ? "isHovered" : ""}
  ${choice.winningState === true ? "isHovered" : ""}`}
  style:background-image={`url(${choice.pictureURL})`}
  style:width={`${widthChoiceCard}%`}
  onmouseenter={() => isHovered = true}
  onmouseleave={() => isHovered = false}
  bind:clientWidth={containerWidth}
  bind:clientHeight={containerHeight}>
  <div class="cl-opac"
    bind:this={inside}>
    <div class="instruction">
      <div class="type">{choice.instruction}</div>
    </div>
  {#if (!isCounting && totalVotes === 0) && isChatVoting}
    {#if isHovered || isDeployed}
      <div class="abspos-icon">
        <IconSettings 
          clickFunction={openSettings}
          {isSettingsOpen}/>
        <ChoiceCardSettings 
          {isSettingsOpen}
          {setChoice}
          {index}
          {resizeRatio}
          {displayMode}
          extraFunc={openSettings}/>
      </div>
      <div class="abspos-close">
        <CloseButton 
          closeFunc={() => deleteChoice(index)}
          extraStyling={`
            width: 20px !important;
            height: 20px !important;
            
            right: 0 !important;
            bottom: 0.5rem;
            border: 1px solid black;
          `}/>
      </div>
    {/if}
    <div class="cl-footer"
      onclick={() => isDeployed = true}
      onblur={() => isDeployed = false}>
      <DivToInput 
          defaultText={choice.name}
          {setChoice}
          variableToAssign={"name"}
          {index}
          {resizeRatio}
          baseFontSize={12}
          extraFunc={setDeployed}/>
    </div>
  {/if}

  {#if !isCounting && totalVotes !== 0}
    <div class="cl-isCounting"
      style:width={widthChoiceCard}>
      <div class="cli-name">{choice.instruction}</div>
      {#if !choosingWinner}
        <div class="cli-percentage">{choice.percentage}%</div>
      {:else}
        <div class="cli-overwatch-squares">
          <AdaptiveGrid
            maxCols=1
            maxItems=10
            choice={choice}
            setWinner={setWinner}
            {resetWinningStatuses}
            {setWinnerImage}/>
        </div>
      {/if}
      <div class="cli-votes">{choice.count} votes</div>
    </div>
  {/if}

  {#if !isChatVoting}
    {#if isHovered || isDeployed}
      <div class="abspos-icon">
        <IconSettings 
          clickFunction={openSettings}
          {isSettingsOpen}/>
        <ChoiceCardSettings 
          {isSettingsOpen}
          {setChoice}
          {index}
          {resizeRatio}
          {displayMode}
          extraFunc={openSettings}/>
      </div>
    {/if}

    <div class="cli-name"
      style:margin-left={0}>
      <DivToInput 
        defaultText={choice.name}
        {setChoice}
        variableToAssign={"name"}
        {index}
        {resizeRatio}
        baseFontSize={13}/>
    </div>
    <div class="cli-overwatch-squares">
      <AdaptiveGrid
        maxCols=1
        maxItems=10
        choice={choice}
        setWinner={setWinner}
        {resetWinningStatuses}
        {setWinnerImage}/>
    </div>

    {#if isHovered || isDeployed}
      <div class="abspos-close">
        <CloseButton 
          closeFunc={() => deleteChoice(index)}
          extraStyling={`
            width: 20px !important;
            height: 20px !important;
            
            right: 0 !important;
            bottom: 0.5rem;
            border: 1px solid black;
          `}/>
      </div>
    {/if}
  {/if}

  {#if isCounting}
    <div class="cl-isCounting">
      <div class="cli-name">{choice.name}</div>
      <div class="cli-percentage">{choice.percentage}%</div>
      <div class="cli-votes">{choice.count} votes</div>
    </div>
  {/if}
  </div>
</div>

<style>
  .choicecard-l3rd {
    position: relative;
    border-radius: 15px;
    height: 100%;
    color: white;
    text-shadow: 1px 1px 1px rgba(0, 0, 0, 0.7);
    background-repeat: no-repeat;
    background-size: cover;
    background-position: center;
    box-shadow: 2px 2px 2px rgba(0, 0, 0, 0.2);
    transition: height 0.2s ease, top 0.2s ease, width 0.2s ease, font-size 0.2s ease;
    top: 0;
    font-size: 16px;
  }

  .choicecard-l3rd:hover {
    height: 300%;
    width: 40%;
    top: -200%;
  }

  .choicecard-l3rd.isHovered {
    height: 300%;
    width: 40%;
    top: -200%;
  }

  .cl-opac {
    background-color: rgba(0, 0, 0, 0.2);
    height: 100%;
    width: 100%;
    border-radius: 15px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: space-evenly;
    position: relative;
  }

  .smaller {
    font-size: 11px;
  }

  .cl-header {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
  }

  .cl-footer {
    text-align: center;
    max-width: 90%;
  }

  .cl-isCounting {
    display: flex;
    flex-direction: column;
    justify-content: space-evenly;
    align-items: center;
    width: 100%;
    height: 100%;
  }

  .cli-percentage {
    font-size: 24px;
  }

  .cli-name {
    font-size: 12px;
    /* white-space: nowrap; */
    text-overflow: ellipsis;
    overflow: hidden;
    max-width: 85%;
    margin-left: 0.5rem;
  }

  .cli-votes {
    font-size: 12px;
  }

  .cli-overwatch-squares {
    width: 100%;
  }

  .instruction {
    position: absolute;
    z-index: 1;
    display: flex;
    align-items: center;
    top: -0.5rem;
    left: -0.25rem;
    max-width: 100px;
    padding: 0.25rem;
    background-color: white;
    border-radius: 15px;
    color: black;
  }

  .type {
    font-size: 12px;
    text-shadow: none;
  }

  .abspos-icon {
    position: absolute;
    top: 0.5rem;
    left: 50%;
    transform: translateX(-50%);
    width: 20px;
  }

  .abspos-close {
    position: absolute;
    bottom: 0.75rem;
    left: 50%;
    transform: translateX(-50%);
    width: 20px;
    /* border: 1px solid black; */
  }
</style>