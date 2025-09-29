<script>
  import SettingsButton from "./SettingsButton.svelte";
  import TopLeftCornerBranding from "./TopLeftCornerBranding.svelte";
  import ChoiceCardLowerThird from "./ChoiceCardLowerThird.svelte";
  import IconChatVoteActivated from "./IconChatVoteActivated.svelte";
  import IconTrophy from "./IconTrophy.svelte";
  import { sleep, chooseWinnerOverwatch, closeVote, chooseWinner } from "./choosingFunctions.js";
  import IconReset from "./IconReset.svelte";
  import { tick } from "svelte";

  let { 
    channel, 
    setChannel, 
    channelChange, 
    setChannelChange,
    connectionVisionError, 
    displayMode, 
    setDisplayMode, 
    choices,
    addChoice,
    setChoice,
    deleteChoice,
    totalVotes,
    resetChoices,
    isCounting,
    setCounting,
    setWinner,
    isChatVoting,
    setChatVoting,
    titleText,
    titleImageSource,
    titleMode,
    setTitleMode,
    selectingWinner,
    setSelectingWinner,
    setWinnerImage,
    clickedNode
  } = $props();
  let iconHovered = $state(false);
  let phantomChoiceHovered = $state(false);
  let resultButtonHovered = $state(false);
  let resetButtonHovered = $state(false);
  let choosingWinner = $state(false);
  let resetWinningStatuses = $state(false);

  function changeTitleMode() {
    if (titleMode === "image") {
      setTitleMode("text") 
    } else {
      setTitleMode('image')
    }
  }

  let widthChoiceCard = $derived.by(() => {
    let res = 0;
    if (choices.length > 0 && choices.length <= 2) {
      res = 25;
      return res;
    } else {
      res = (25 - 3.5 * (choices.length - 2));
      if (res < 9) {
        res = 9;
      }
      return res;
    }
  })

  async function launchWinningProcess() {
    if (selectingWinner) {
      return;
    }
    
    choosingWinner = true;
    setSelectingWinner(true);
    await tick();
    await chooseWinnerOverwatch(sleep, choices, setChoice);
    resetWinningStatuses = !resetWinningStatuses;
    setSelectingWinner(false);      
  }
</script>

<!-- svelte-ignore a11y_no_static_element_interactions --> <!-- svelte-ignore a11y_click_events_have_key_events -->
<!-- svelte-ignore a11y_missing_attribute -->
<div class="lower-third"
  style:width={`calc(45vw + (${(choices.length - 3) > 0 ? (choices.length - 3) : 0} * 3vw)`}>
  <div class="inner-l3rd">
    <TopLeftCornerBranding displayMode={displayMode}/>
    <div class="title"
      onclick={() => changeTitleMode()}>
      {#if titleMode === "text"}
        <p>{titleText}</p>
      {:else}
        <div class="img-container">
          <img class="title-img" 
            src={titleImageSource} />
        </div>
      {/if}
    </div>
    <div class="choicecards-placeholder">
    <div class="choicecard-l3rd-container">
      <div class="ccl3-inner-container">
        {#each choices as choice, i}
          <ChoiceCardLowerThird 
            choice={choice}
            index={i}
            setChoice={setChoice}
            deleteChoice={deleteChoice}
            totalVotes={totalVotes}
            isCounting={isCounting}
            setWinner={setWinner}
            choosingWinner={choosingWinner}
            widthChoiceCard={widthChoiceCard}
            {isChatVoting}
            {resetWinningStatuses}
            {setWinnerImage}
            {displayMode}
            />
        {/each}
        
        {#if !isCounting && totalVotes === 0 && choices.length < 5 && !selectingWinner}
        <div class="phantom-choice"
          onmouseenter={() => phantomChoiceHovered = true}
          onmouseleave={() => phantomChoiceHovered = false}>
          <div class="easier-button"
            style:margin-top={phantomChoiceHovered ? 0 : "1.7rem"}
            onclick={() => addChoice()}>
            <button
              class="add-choice-button">
              +
            </button>
          </div>
        </div>
        {/if}
      </div>
    </div>
    </div>
    <SettingsButton 
      channel={channel}
      setChannel={setChannel}
      channelChange={channelChange}
      setChannelChange={setChannelChange}
      connectionVisionError={connectionVisionError}
      displayMode={displayMode}
      setDisplayMode={setDisplayMode}
      isChatVoting={isChatVoting}
      setChatVoting={setChatVoting}
      isCounting={isCounting}
      {setChoice}
      {choices}
      {clickedNode}
      />
    <div class="open-chat-vote"
      style:width={ isCounting 
        ? "100px" 
        : totalVotes === 0
          ? "100px"
          : "300px" }>
      
      {#if isChatVoting}
        <button class="open-chat-vote-button"
          onmouseenter={() => iconHovered = true}
          onmouseleave={() => iconHovered = false}
          style:background-color={isCounting ? "#4ec2a1" : "white"}
          onclick={() => (
            setCounting(!isCounting),
            iconHovered = false
          )}>
          <IconChatVoteActivated 
            displayMode={displayMode}
            isCounting={isCounting}/>
          {#if iconHovered}
            <div class="tooltip-ocv"
              style:width={isCounting 
                ? "120px" 
                : totalVotes === 0 
                  ? "110px"
                  : "150px"}>
              <p>{isCounting 
                  ? "Close chat vote?" 
                  : totalVotes === 0
                    ? "Open chat vote"
                    : "Reopen chat votes?"}</p>
            </div>
          {/if}
        </button>
      {:else}
        <button class="open-chat-vote-button"
          onmouseenter={() => iconHovered = true}
          onmouseleave={() => iconHovered = false}
          onclick={() => launchWinningProcess()}>
          <IconTrophy />
          {#if iconHovered}
            <div class="tooltip-ocv">
              <p>Get winner</p>
            </div>
          {/if}
        </button>
      {/if}

      {#if !isCounting && totalVotes !== 0}
        
          <button class="l3r-button"
            onmouseenter={() => resultButtonHovered = true}
            onmouseleave={() => resultButtonHovered = false}
            onclick={async() => (
              choosingWinner = true,
              await closeVote(setCounting, choices, setChoice),
              chooseWinnerOverwatch(sleep, choices, setChoice)
            )}>
            <IconTrophy />
            {#if resultButtonHovered}
            <div class="tooltip-ocv">
              <p>Get results</p>
            </div>
          {/if}
          </button>
          

          <button class="l3r-button"
            onmouseenter={()=> resetButtonHovered = true}
            onmouseleave={()=> resetButtonHovered = false}
            onclick={() => resetChoices()}>
            <IconReset />
            {#if resetButtonHovered}
              <div class="tooltip-ocv">
                <p>Reset votes</p>
              </div>
            {/if}
          </button>

      {/if}
    </div>
  </div>
</div>

<style>
  .lower-third {
    position: fixed;
    bottom: 0;
    left: 0;
    height: 75px;
    width: 45vw;
    background-color: rgba(1, 171, 199, 0.5);
    backdrop-filter: blur(15px);
    border-top-right-radius: 15px;
    display: flex;
    flex-direction: column;
  }

  .inner-l3rd {
    display: flex;
    height: 100%;
    width: 100%;
    position: relative;
    justify-content: space-between;
    /* border: 1px solid black; */
  }

  .title {
    color: white;
    width: 200px;
    padding: 0.5rem;
    display: flex;
    justify-content: center;
    align-items: center;
    text-align: center;
    margin-top: 0.5rem;
    margin-left: 0.5rem;
    /* border: 1px solid blue; */
  }

  .title p {
    margin: 0;
  }

  .title:hover {
    cursor: pointer;
  }

  .img-container {
    width: 100%;
  }

  .title-img {
    max-width: 100%;
    height: auto;
  }

  .choicecards-placeholder {
    width: 100%;
    /* border: 1px solid black; */
    position: relative;
  }

  .choicecard-l3rd-container {
    height: 100%;
    width: 100%;
    position: absolute;
    top: -15px;
    left: 0px;
    z-index: 2;
    /* border: 1px solid red; */
  }

  .ccl3-inner-container {
    position: relative;
    display: flex;
    justify-content: space-evenly;
    height: 100%;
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
  }

  .phantom-choice:hover {
    border: 1px solid white;
    width: 25%;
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
    padding: 1rem;
    margin-top: 1.7rem;
    transition: margin-top 0.2s ease;
  }

  .easier-button:hover {
    cursor: pointer;
    margin-top: 0;
  }

  .open-chat-vote {
    display: flex;
    justify-content: space-evenly;
    align-items: center;
    width: 100px;
    position: relative;
    /* border: 1px solid black; */
    margin-right: 1rem;
  }

  .open-chat-vote-button {
    border-radius: 50%;
    font-size: 12px;
    border: none;
    /* margin: 0.5rem; */
    height: 35px;
    width: 35px;
    display: flex;
    position: relative;
    justify-content: center;
    align-items: center;
  }

  .open-chat-vote-button:hover {
    cursor: pointer;
  }

  .tooltip-ocv {
    position: absolute;
    top: -1.5rem;
    left: 50%;
    transform: translate(-50%, -50%);
    z-index: 11;
    background-color: white;
    padding: 0.5rem;
    border-radius: 15px;
    display: flex;
    justify-content: center;
    box-shadow: 1px 1px 1px rgba(0, 0, 0, 0.5);
    width: 100px;
    font-size: 16px;
  }

  .tooltip-ocv p {
    margin: 0;
  }

  /* .l3-results {
    height: 100%;
    width: 50%;
    display: flex;
    justify-content: center;
    align-items: center;
  } */

  .l3r-button {
    border-radius: 50%;
    border: none;
    padding: 0.5rem;
    position: relative;
    width: 35px;
    height: 35px;
  }

  .l3r-button:hover {
    cursor: pointer;
  }
</style>