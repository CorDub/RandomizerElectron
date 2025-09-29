<script>
  import CloseButton from "./CloseButton.svelte";
  import AdaptiveGrid from './AdaptiveGrid.svelte';
  import DivToInput from './DivToInput.svelte';
  import ChoiceCardSettings from './ChoiceCardSettings.svelte';
  import IconSettings from './IconSettings.svelte';
  import { calcResizeRatio } from './utils';

  let { 
    choice, 
    setChoice, 
    index, 
    deleteChoice, 
    isCounting,
    setWinner,
    widthChoiceCard,
    imageMode,
    setImageMode,
    totalVotes,
    isChatVoting,
    resetWinningStatuses,
    setWinnerImage
    } = $props();
  let isSettingsOpen = $state(false);
  let w = $state();
  let h = $state();
  let resizeRatio = $state(1);
  let imageModeCoefficient = $state(1.2);

  function toggleSettingsOpen() {
    isSettingsOpen = !isSettingsOpen;
  }

  $effect(() => {
    if (imageMode === "window") {
      imageModeCoefficient = 0.7;
      resizeRatio = calcResizeRatio(w, h, 43780, imageModeCoefficient);
    } else if (imageMode === "background") {
      imageModeCoefficient = 1.2;
      if ((w * h) < 43780) {
        resizeRatio = calcResizeRatio(w, h, 43780, imageModeCoefficient);
      }
    } else {
      console.log("image mode not recognized, passed as: ", imageMode);
    }

    if ((w * h) < 43780) {
      resizeRatio = calcResizeRatio(w, h, 43780, imageModeCoefficient);
    }
  })

</script>

<style>
  .choicecard {
    height: 100%;
    width: 25%;
    border-radius: 15px;
    background-repeat: no-repeat;
    background-size: cover;
    background-position: center;
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: space-between;
    color: white;
  }

  .choicecard-counting {
    height: 100%;
    width: 25%;
    border-radius: 15px;
    background-image: url('src/assets/volskaya-screenshot-004.jpeg');
    background-repeat: no-repeat;
    background-size: cover;
    background-position: center;
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: space-evenly;
  }

  .contrast {
    height: 100%;
    width: 100%;
    border-radius: 15px;
    background-color: rgba(0, 0, 0, 0.25);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: space-between;
    max-height: 100%;
  }

  .number-votes {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    color: white;
    min-height: 0;
  }

  .actual-number {
    font-size: 35px;
    min-height: 0;
  }

  .choicecard-header {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: start;
    gap: 0.5rem;
    margin-top: 0.5rem;
    margin-bottom: 0.5rem;
    max-width: 100%;
    max-height: 80%;
    padding: 0.5rem;
  }

  /* .ch-for {
    font-size: 16px;
    text-align: center;
  } */

  .choicecard-img {
    max-height: 50%;
    max-width: 80%;
    padding: 0.25rem;
    border: 1px solid white;
  }

  .cci-img {
    width: 100%;
    height: 100%;
    object-fit: contain;
  }

  .choice-button-instructions {
    display: flex;
    flex-direction: column;
    align-items: center;
    position: relative;
    color: white;
    max-width: 100%;
    max-height: 30%;
    margin-bottom: 0.5rem;
    min-height: 0;
  }

  .choice-button {
    border-radius: 15px;
    border: none;
    padding: 0.5rem;
    background-color: transparent;
    font-size: 24px;
    color: white;
  }

  .below {
    position: absolute;
    display: flex;
    align-items: end;
    justify-content: end;
    width: 100%;
    height: 100%;
    z-index: -1;
  }

  .results {
    position: absolute;
    z-index: -1;
    background-color: black;
    width: 100%;
    height: 0%;
    border-radius: 15px;
    color: white;
  }

  .overwatch-squares {
    width: 90%;
    height: 20%;
    margin-bottom: 1rem;
  }

  .percentage-votes {
    color: white;
    text-align: center;
    min-height: 0;
  }

  .abspos-icon {
    position: absolute;
    top: 5px;
    left: 5px;
    z-index: 5;
  }

  .counting-name {
    color: white;
    max-width: 100%;
    text-align: center;
    padding: 0.5rem;
    font-size: 20px;
    min-height: 0;
  }

  .counting-header {
    min-height: 0;
    max-height: 70%;
    display: flex;
    flex-direction: column;
  }
</style>

<!-- svelte-ignore a11y_no_static_element_interactions -->
<!-- svelte-ignore a11y_click_events_have_key_events -->
<!-- svelte-ignore a11y_missing_attribute -->
<div class={!isCounting ? "choicecard" : "choicecard-counting"}
  style:width={`${widthChoiceCard}%`}
  style:background-image={
    imageMode === "background" 
    ? `url("${choice.pictureURL}")`
    : ""
  }
  style:background-color={
    imageMode === "background"
    ? ''
    : "rgba(1, 171, 199, 10.5)"
  }
  bind:clientWidth={w}
  bind:clientHeight={h}>
  <div class="contrast">
  <div class="counting-header">
    {#if isCounting}
      <div class="counting-name">
        {choice.name}
      </div>
      <div class="number-votes">
        <p class="actual-number">{choice.count}</p>
        <p class="word-votes">votes</p>
      </div>
      <div class="percentage-votes">
        <p>{choice.percentage} %</p>
      </div>
    {/if}
  </div>
  
  {#if !isCounting}
    <CloseButton closeFunc={() => deleteChoice(index)}/>
    <div class="abspos-icon">
      <IconSettings 
        clickFunction={toggleSettingsOpen}
        {isSettingsOpen}/>
      <ChoiceCardSettings 
        {isSettingsOpen}
        {imageMode}
        {setImageMode}
        {setChoice}
        {index}
        {resizeRatio}/>
    </div>
    <div class="choicecard-header">
      <DivToInput 
        defaultText={choice.name}
        {setChoice}
        variableToAssign={"name"}
        {index}
        {resizeRatio}
        baseFontSize={16}/>
    </div>

    {#if imageMode === "window"}
      <div class="choicecard-img">
        <img class="cci-img"
          src={choice.pictureURL}/>
      </div>
    {/if}
  {/if}

  {#if isChatVoting}
  <div class="choice-button-instructions">
    {#if choice.count === 0}
      <div class="cbi-type"
        style:font-size={`${12 * resizeRatio}px`}>
        Type
      </div>
    {/if}


    <div class='choice-button'>
      {choice.instruction}
    </div>

    {#if choice.count === 0}
      <div class="cbi-chat"
        style:font-size={`${12 * resizeRatio}px`}>
        in the chat
      </div>
    {/if}
  </div>

  <div class="below">
    <div class="results"
      style="height: {choice.results * 10}%"></div>
  </div>
  {/if}

  {#if !isCounting && (totalVotes > 0 || !isChatVoting)}
    <div class="overwatch-squares">
      <AdaptiveGrid 
        maxCols=1 
        maxItems=10
        choice={choice}
        setWinner={setWinner}
        {resetWinningStatuses}
        {setWinnerImage}/>
    </div>
  {/if}
  </div>
</div>