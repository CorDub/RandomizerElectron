<script>
  import { onMount } from 'svelte';
  import Login from "./Login.svelte";
  import ChoicePage from "./ChoicePage.svelte";
  import "./app.css";
  import Winner from "./Winner.svelte";
  import TopLeftCornerBranding from './TopLeftCornerBranding.svelte';
  import SettingsButton from './SettingsButton.svelte';
  import LowerThird from './LowerThird.svelte';
  import titleImageSource from './assets/Jump_logo_ligne_blanc_cropped.png';
  import volskayaSource from './assets/volskaya-screenshot-004.jpeg'

  //CHANNEL LOGIC

  let channel = $state();
  let channelChange = $state(false);
  let connectionVisionError = $state("");

  onMount(async() => {
    await retrieveChannelName();
    if (channel) {
      await window.electronBackend.openWebSocket();
    }
  })

  function setChannelChange(boolean) {
    channelChange = boolean;
  }

  window.electronBackend.onChannelChange((value) => {
    setChannelChange(value);
  })
  
  window.electronBackend.onMessageReceived((message) => {
    if (isCounting === true) {
      for (const choice of choices) {
        if (message.toLowerCase() === choice.instruction) {
          choice.count += 1
          totalVotes += 1
          for (const choice of choices) {
            choice.percentage = Math.round((choice.count * 100) / totalVotes)
          }
          continue;
        }
      }
    } 
  })

  async function retrieveChannelName() {
    const channelFromBackend = await window.electronBackend.getChannel();
    if (channelFromBackend.name) {
      channel = channelFromBackend.name
    }
  }

  async function setChannel (newChannel) {
    if (newChannel !== channel) {
      try {
        const response = await window.electronBackend.setChannel(newChannel);
        console.log("response", response);
        if (!response.error) {
          channel = newChannel;
        } else {
          connectionVisionError = `${response.error} - check that it's the correct channel, restart the app or wait a bit.`
          setTimeout(() => {
            channelChange = false;
            connectionVisionError = "";
          }, 2500)
          await retrieveChannelName();
        }
      } catch (error) {
        console.log(error);
      }
    }
  }

  // VOTING LOGIC

  let choices = $state([
    {
      "instruction": "1",
      "count": 0,
      "percentage": 0,
      "results": 0,
      "squares": 0,
      "winningState": false,
      "iterations": 0,
      "arrayOfTimes": [],
      "last": false,
      "name": "Enter choice here",
      "pictureURL": `${volskayaSource}`
    }, 
    { 
      "instruction":"2",
      "count": 0,
      "percentage": 0,
      "results": 0,
      "squares": 0,
      "winningState": false,
      "iterations": 0,
      "arrayOfTimes": [],
      "last": false,
      "name": "Enter choice here",
      "pictureURL": ""
    }]);
  let isCounting = $state(false);
  let totalVotes = $state(0);
  let winner = $state("");
  let winnerImage = $state("");
  let isChatVoting = $state(true);
  let selectingWinner = $state(false);

  function setCounting(newState) {
    isCounting = newState
  }
  function setWinner(newWinner) {
    winner = newWinner;
  }
  function setWinnerImage(newURL) {
    winnerImage = newURL;
  }
  function setSelectingWinner(newValue) {
    selectingWinner = newValue;
  }
  function setChatVoting(newState) {
    isChatVoting = newState
  }
  function setChoice(index, value) {
    choices[index] = {...choices[index], ...value}
  }
  function updateChoice(index, entry, value) {
    choices[index][entry] = value
  }

  function deleteChoice(index) {
    let newChoices = [];
    for (let i = 0; i < choices.length; i++) {
      if (i === index) {
        continue
      } else {
        newChoices.push(choices[i]) 
      }
    }

    for (let i = 0; i < newChoices.length; i++) {
      newChoices[i].instruction = `${String(i+1)}`
    }
    choices = newChoices;
  }

  function addChoice() {
    if (!isChatVoting) {
      choices.push(
        {
          "instruction": `${String(choices.length+1)}`,
          "count": 0,
          "percentage": Math.round(100/choices.length),
          "results": 0,
          "squares": 3,
          "winningState": false,
          "iterations": 0,
          "arrayOfTimes": [],
          "last": false,
          "name": "Enter choice here",
          "pictureURL": ""
        }
      );
    } else {
      choices.push(
        {
          "instruction": `${String(choices.length+1)}`,
          "count": 0,
          "percentage": 0,
          "results": 0,
          "squares": 0,
          "winningState": false,
          "iterations": 0,
          "arrayOfTimes": [],
          "last": false,
          "name": "Enter choice here",
          "pictureURL": ""
        }
      );
    }
    
    for (let i = 0; i < choices.length; i++) {
      choices[i].instruction = `${String(i+1)}`
    }
  }

  function resetChoices() {
    choices = [
    {
      "instruction":"1",
      "count": 0,
      "percentage": 0,
      "results": 0,
      "squares": 0,
      "winningState": false,
      "iterations": 0,
      "arrayOfTimes": [],
      "last": false,
      "name": "Enter choice here",
      "pictureURL": ""
    }, 
    { 
      "instruction":"2",
      "count": 0,
      "percentage": 0,
      "results": 0,
      "squares": 0,
      "winningState": false,
      "iterations": 0,
      "arrayOfTimes": [],
      "last": false,
      "name": "Enter choice here",
      "pictureURL": ""
    }];
    totalVotes = 0;
    if (!isChatVoting) {
      for (let i = 0; i < choices.length; i++) {
        choices[i].squares = 3;
        choices[i].percentage = Math.round(100 / choices.length);
      }
    }
  }

  // $inspect(choices);

  // SETTINGS LOGIC

  let titleText = $state("Which map should be next?");
  // let titleImageSource = $state("src/assets/Jump_logo_ligne_blanc_cropped.png");
  let titleMode = $state("text");
  let displayMode = $state("Window");
  let displayChange = $state(false);
  let imageMode = $state("background");
  let clickedNode = $state();
  let locked = $state(false);

  function setDisplayMode(newMode) {
    displayChange = true
    setTimeout(() => {
      displayMode = newMode;
      displayChange = false;
    }, 250)
  }

  function setTitleMode(newMode) {
    titleMode = newMode;
  } 

  function setImageMode(newMode) {
    imageMode = newMode;
  }

  function setClickedNode(event) {
    clickedNode = event.target;
  }

</script>

<!-- svelte-ignore a11y_click_events_have_key_events -->
<!-- svelte-ignore a11y_no_static_element_interactions -->
<div id="app"
  onclick={(event) => setClickedNode(event)}>
  {#if !channel}
    <Login 
      setChannel = {setChannel} />
  {:else}
    {#if displayMode === "Window"}
      <div class="inner-app"
        style:width={displayChange ? 0 : "50vw"}
        style:height={displayChange ? 0 : "70vh"}>
        <TopLeftCornerBranding 
          displayMode={displayMode}/>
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
          {clickedNode}/>
        <ChoicePage 
          isCounting={isCounting}
          setCounting={setCounting}
          choices={choices}
          addChoice={addChoice}
          setChoice={setChoice}
          updateChoice={updateChoice}
          deleteChoice={deleteChoice}
          totalVotes={totalVotes}
          resetChoices={resetChoices}
          setWinner={setWinner}
          isChatVoting={isChatVoting}
          titleText={titleText}
          titleImageSource={titleImageSource}
          {titleMode}
          {setTitleMode}
          {imageMode}
          {setImageMode}
          {selectingWinner}
          {setSelectingWinner}
          {setWinnerImage}
          {locked}/>
      </div>
      {#if winner!==""} 
        <Winner 
          winner={winner}
          {winnerImage}
          setWinner={setWinner}
          {setWinnerImage}
          resetChoices={resetChoices}/>
      {/if}
    {:else}
      <LowerThird 
        channel={channel}
        setChannel={setChannel}
        channelChange={channelChange}
        setChannelChange={setChannelChange}
        connectionVisionError={connectionVisionError}
        displayMode={displayMode}
        setDisplayMode={setDisplayMode}
        choices={choices}
        addChoice={addChoice}
        setChoice={setChoice}
        deleteChoice={deleteChoice}
        totalVotes={totalVotes}
        resetChoices={resetChoices}
        isCounting={isCounting}
        setCounting={setCounting}
        setWinner={setWinner}
        isChatVoting={isChatVoting}
        setChatVoting={setChatVoting}
        titleText={titleText}
        titleImageSource={titleImageSource}
        {titleMode}
        {setTitleMode}
        {selectingWinner}
        {setSelectingWinner}
        {setWinnerImage}
        {clickedNode}/>
      {#if winner!==""} 
        <Winner 
          winner={winner}
          {winnerImage}
          setWinner={setWinner}
          {setWinnerImage}
          resetChoices={resetChoices}/>
      {/if}
    {/if}
  {/if}
</div>

<style>
  #app {
    width: 100vw;
    height: 100vh;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
  }

  .inner-app {
    z-index: 0;
    position: relative;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    background-color: rgba(1, 171, 199, 0.5);
    backdrop-filter: blur(15px);
    border-radius: 15px;
    transition: width 0.25s ease, height 0.25s ease;
  }
</style>
