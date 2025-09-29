<script>
  import AdaptiveGridChoiceCard from "./AdaptiveGridChoiceCard.svelte";
  import { 
    sleep, 
    chooseWinner, 
    chooseWinnerAlternate, 
    chooseWinnerOverwatch,
  } from "./choosingFunctions.js";

  let { 
    isCounting, 
    setCounting, 
    choices,
    setChoice,
    updateChoice,
    addChoice,
    deleteChoice,
    totalVotes,
    resetChoices,
    setWinner,
    isChatVoting,
    titleText,
    titleImageSource,
    titleMode,
    setTitleMode,
    imageMode,
    setImageMode,
    selectingWinner,
    setSelectingWinner,
    setWinnerImage,
    locked
  } = $props();

  let resetWinningStatuses = $state(false);

  function closeVote() {
    setCounting(!isCounting)
    for (const index in choices) {
      setChoice(index, {
        'squares': Math.round((choices[index].percentage * 10) / 100)
      })
    }
  }

  function changeTitleMode() {
    if (titleMode === "image") {
      setTitleMode("text") 
    } else {
      setTitleMode('image')
    }
  }

  async function launchWinningProcess() {
    if (selectingWinner) {
      return;
    }

    setSelectingWinner(true),
    await chooseWinnerOverwatch(sleep, choices, setChoice),
    resetWinningStatuses = !resetWinningStatuses,
    setSelectingWinner(false)
  }
</script>

<style>
  .container {
    width: 80%;
    height: 80%;
    position: relative;
    display: flex;
    flex-direction: column;
    justify-content: space-evenly;
    gap: 0.5rem;
    max-height: 80%;
  }

  .total-votes {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    position: relative;
    height: 10%;
    color: white;
    max-height: 10%;
    
  }

  .total-votes-number {
    display: flex;
    flex-direction: column;
    align-items: center;
    margin: 0.5rem;
    padding: 0.5rem;
  }

  .total-votes-number p {
    margin: 0;
  }

  .actual-number {
    font-size: 35px;
  }

  .container-choicecard {
    display: flex;
    flex-direction: column;
    justify-content: center;
    height: 70%;
    max-height: 50vh;
  }

  .footer {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: space-between;
  }

  .get-started-button {
    padding: 0.5rem;
    font-size: 16px;
    border-radius: 15px;
    border: none;
    transition: background-color 0.2s ease;
  }

  .get-started-button:hover {
    cursor: pointer;
    background-color: #4ec2a1;
    color: white;
  }

  .get-started-button-counting {
    padding: 0.5rem;
    font-size: 16px;
    border-radius: 15px;
    border: none;
    transition: background-color 0.2s ease;
  }

  .get-started-button-counting:hover {
    cursor: pointer;
    background-color: #c45463;
    color: white;
  }

  .no-votes-button {
    border-radius: 15px;
    border: none;
    padding: 0.5rem;
    font-size: 16px;
  }

  .no-votes-button:hover {
    cursor: pointer;
  }

  .reset-votes-button {
    padding: 0.5rem;
    font-size: 16px;
    border-radius: 15px;
    border: none;
    position: absolute;
    top: -15px;
    right: -25px;
  }

  .reset-votes-button:hover {
    cursor: pointer;
  }

  .header {
    display: flex;
    flex-direction: column;
    align-items: center;
  }

  .choose-button {
    font-size: 16px;
    border-radius: 15px;
    border: none;
    padding: 0.5rem;
    margin-top: 0.5rem;
  }

  .choose-button:hover {
    cursor: pointer;
  }

  .title-text {
    color: white;
    font-size: 24px;
  }

  .title-text p {
    margin: 0;
  }

  .title-text:hover {
    cursor: pointer;
  }

</style>

<div class="container">
  {#if isCounting}
    <div class="total-votes">
      <div class="total-votes-number">
        <p>Total number of votes</p>
        <p class="actual-number">{totalVotes}</p>
      </div>
    </div>
  {/if}

  {#if totalVotes > 0}
    <button class="reset-votes-button"
      onclick={() => resetChoices()}>
      Reset
    </button>
  {/if}

  <!-- svelte-ignore a11y_click_events_have_key_events -->
  <!-- svelte-ignore a11y_no_static_element_interactions -->
  <!-- svelte-ignore a11y_missing_attribute -->
  {#if !isCounting}
    <div class="header">
      
      <div class="title-text"
        onclick={() => changeTitleMode()}>
        {#if titleMode === "text"}
          <p>{titleText}</p>
        {:else}
          <img src={titleImageSource} />
        {/if}
      </div>
      
    </div>
  {/if}

  <div class="container-choicecard">
    <AdaptiveGridChoiceCard 
      choices={choices}
      setChoice={setChoice}
      deleteChoice={deleteChoice}
      isCounting={isCounting}
      setWinner={setWinner}
      totalVotes={totalVotes}
      addChoice={addChoice}
      {imageMode}
      {setImageMode}
      {isChatVoting}
      {resetWinningStatuses}
      {selectingWinner} 
      {setSelectingWinner}
      {setWinnerImage}/>
  </div>

  <div class="footer">
    {#if isChatVoting}
      <button class={!isCounting ? "get-started-button" : "get-started-button-counting"}
        onclick={() => closeVote()}>
        {isCounting 
          ? "Close chat votes" 
          : totalVotes > 0 
            ? "Re-open chat votes"
            : "Open chat votes"}
      </button>
    {/if}

    {#if !isChatVoting}
      <button class="no-votes-button"
        onclick={() => launchWinningProcess()}>
        Get winner
      </button>
    {/if}

    {#if totalVotes > 0 && !isCounting}
      <button class="choose-button"
        onclick={() => chooseWinnerOverwatch(sleep, choices, setChoice)}>
        Get winner
      </button>
    {/if}
  </div>
</div>