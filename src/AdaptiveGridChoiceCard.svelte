<script>
  import ChoiceCard from "./ChoiceCard.svelte";
  let { 
    choices,
    setChoice,
    deleteChoice,
    isCounting,
    setWinner,
    totalVotes,
    addChoice,
    imageMode,
    setImageMode,
    isChatVoting,
    resetWinningStatuses,
    selectingWinner,
    setSelectingWinner,
    setWinnerImage
  } = $props();
  let numItems = $derived(choices.length);
  let widthChoiceCard = $derived.by(() => {
    let res = 0;
    if (choices.length > 0 && choices.length <= 2) {
      res = 25;
      return res;
    } else if (choices.length > 5) {
      res = 17;
      return res;
    } else {
      res = (25 - 3.5 * (choices.length - 2));
      return res;
    }
  })

</script>

<!-- svelte-ignore a11y_click_events_have_key_events -->
<!-- svelte-ignore a11y_no_static_element_interactions -->
<div class="adaptive-grid-choicecard">
  <div class="agcc-row">
    {#if numItems <= 5}
      {#each {length: numItems}, i}
        <ChoiceCard 
          choice={choices[i]}
          setChoice={setChoice}
          index={i}
          deleteChoice={deleteChoice}
          isCounting={isCounting}
          setWinner={setWinner}
          widthChoiceCard={widthChoiceCard}
          {imageMode}
          {setImageMode}
          {totalVotes}
          {isChatVoting}
          {resetWinningStatuses}
          {setWinnerImage}/>
      {/each}
    {:else}
      {#each {length: 5}, i}
        <ChoiceCard 
          choice={choices[i]}
          setChoice={setChoice}
          index={i}
          deleteChoice={deleteChoice}
          isCounting={isCounting}
          setWinner={setWinner}
          widthChoiceCard={widthChoiceCard}
          {imageMode}
          {setImageMode}
          {totalVotes}
          {isChatVoting}
          {resetWinningStatuses}
          {setWinnerImage}/>
      {/each}
    {/if}
    {#if numItems < 5 && !isCounting && totalVotes === 0 && !selectingWinner}
      <div class="phantom-choice"
        style:--hover-width={`${widthChoiceCard}%`}>
        <div class="easier-button"
            onclick={() => addChoice()}>
            <button
              class="add-choice-button">
              +
            </button>
          </div>
      </div>
    {/if}
  </div>
  {#if numItems > 5} 
    <div class="agcc-row">
      {#each {length: numItems - 5}, i}
        <ChoiceCard 
          choice={choices[5 + i]}
          setChoice={setChoice}
          index={5 + i}
          deleteChoice={deleteChoice}
          isCounting={isCounting}
          setWinner={setWinner}
          widthChoiceCard={widthChoiceCard}
          {imageMode}
          {setImageMode}
          {totalVotes}
          {isChatVoting}
          {resetWinningStatuses}
          {setWinnerImage}/>
      {/each}
      {#if !isCounting && totalVotes === 0 && numItems < 5 && !selectingWinner}
        <div class="phantom-choice"
          style:--hover-width={`${widthChoiceCard}%`}>
          <div class="easier-button"
              onclick={() => addChoice()}>
              <button
                class="add-choice-button">
                +
              </button>
            </div>
        </div>
      {/if}
    </div>
  {/if}
</div>

<style>
  .adaptive-grid-choicecard {
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 1rem;
    height: 400px;
  }

  .agcc-row {
    display: flex;
    justify-content: space-evenly;
    flex: 1 1 0;
    max-height: 300px;
  }

  .phantom-choice {
    border: 1px solid transparent;
    height: 100%;
    width: 5%;
    display: flex;
    justify-content: center;
    align-items: center;
    border-radius: 15px;
    transition: border 0.2s ease, width 0.2s ease;
    --hover-width: 25%;
  }

  .phantom-choice:hover {
    border: 1px solid white;
    width: var(--hover-width);
  }

  .add-choice-button {
    padding: 0.5rem 0.75rem 0.5rem 0.75rem;
    border-radius: 15px;
    border: none;
  }

  .add-choice-button:hover {
    cursor: pointer;
  }

  .easier-button {
    padding: 2rem;
  }

  .easier-button:hover {
    cursor: pointer;
  }
</style>