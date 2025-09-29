<script>
  import ConnectionVision from "./ConnectionVision.svelte";
  import SlidingBottomButton from "./SlidingBottomButton.svelte";

  let { 
    channel, 
    setChannel, 
    channelChange, 
    setChannelChange,
    connectionVisionError, 
    displayMode, 
    setDisplayMode,
    isChatVoting,
    setChatVoting,
    isCounting,
    setChoice,
    choices,
    clickedNode,
  } = $props();
  let menuClassOpen = $state('settings-menu-open');
  let menuTransformOrigin = $state('top right');
  let menuOpened = $state(false); 
  let menuDisplayed = $state(false);
  let changeDisplayHovered = $state(false);
  let settingsButtonNode = $state();

  $effect(() => {
    if (displayMode === "Lower Third") {
      menuClassOpen = 'settings-menu-l3rd-open'
      menuTransformOrigin = "bottom right"
    } else {
      menuClassOpen = 'settings-menu-open'
      menuTransformOrigin = 'top right'
    }
  })

  $effect(() => {
    if (!settingsButtonNode.contains(clickedNode)) {
      menuOpened = false;
    }
  })

  function gearClicked() {
    menuOpened = !menuOpened;
    if (menuDisplayed === false) {
      setTimeout(() => {
        menuDisplayed = true
      }, 250)
    } else {
      menuDisplayed = false
    }
  }

  function changeDisplayMode() {
    if (displayMode === "Lower Third") {
      setDisplayMode("Window")
    } else {
      setDisplayMode("Lower Third")
    }
  }

</script>

<!-- svelte-ignore a11y_no_static_element_interactions -->
<!-- svelte-ignore a11y_click_events_have_key_events -->
<div class="settings-button"
  bind:this={settingsButtonNode}>
  <div class="settings-relative">
    <svg class="icon-gear"
      onclick={() => gearClicked()}
      xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.0.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc.-->
      <path d="M259.1 73.5C262.1 58.7 275.2 48 290.4 48L350.2 48C365.4 48 378.5 58.7 381.5 73.5L396 143.5C410.1 149.5 423.3 157.2 435.3 166.3L503.1 143.8C517.5 139 533.3 145 540.9 158.2L570.8 210C578.4 223.2 575.7 239.8 564.3 249.9L511 297.3C511.9 304.7 512.3 312.3 512.3 320C512.3 327.7 511.8 335.3 511 342.7L564.4 390.2C575.8 400.3 578.4 417 570.9 430.1L541 481.9C533.4 495 517.6 501.1 503.2 496.3L435.4 473.8C423.3 482.9 410.1 490.5 396.1 496.6L381.7 566.5C378.6 581.4 365.5 592 350.4 592L290.6 592C275.4 592 262.3 581.3 259.3 566.5L244.9 496.6C230.8 490.6 217.7 482.9 205.6 473.8L137.5 496.3C123.1 501.1 107.3 495.1 99.7 481.9L69.8 430.1C62.2 416.9 64.9 400.3 76.3 390.2L129.7 342.7C128.8 335.3 128.4 327.7 128.4 320C128.4 312.3 128.9 304.7 129.7 297.3L76.3 249.8C64.9 239.7 62.3 223 69.8 209.9L99.7 158.1C107.3 144.9 123.1 138.9 137.5 143.7L205.3 166.2C217.4 157.1 230.6 149.5 244.6 143.4L259.1 73.5zM320.3 400C364.5 399.8 400.2 363.9 400 319.7C399.8 275.5 363.9 239.8 319.7 240C275.5 240.2 239.8 276.1 240 320.3C240.2 364.5 276.1 400.2 320.3 400z"/>
    </svg>
    <div class={`
      settings-menu 
      ${displayMode === "Lower Third" ? 'l3rd' : 'window'}
      ${menuOpened ? 'open' : ''}
      `}
      style:transform-origin={menuTransformOrigin}>
      <ConnectionVision
        channel={channel}
        setChannel={setChannel}
        channelChange={channelChange}
        setChannelChange={setChannelChange}
        connectionVisionError={connectionVisionError}/>
      <div class="display-mode-selector"
        onclick={() => changeDisplayMode()}
        onmouseenter={() => changeDisplayHovered = true}
        onmouseleave={() => changeDisplayHovered = false}>
        Display mode: <span class="green-span">{displayMode}</span>
        <div class={`
          display-mode-selector-question
          ${changeDisplayHovered ? "hovered" : ""}`
          }>
          <p class="dmsq-text">Change display mode?</p>
        </div>
      </div>
      <SlidingBottomButton 
          isChatVoting={isChatVoting}
          setChatVoting={setChatVoting}
          {setChoice}
          {choices}/>
    </div>
  </div>
</div>

<style>
  .settings-button {
    position: absolute;
    top: -20px;
    right: -20px;
    z-index: 10;
  }

  .settings-relative {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: end;
    z-index: 11;
  }

  .icon-gear {
    width: 20px;
    height: 20px;
    padding: 0.5rem;
    border-radius: 50%;
    background-color: white;
    fill: black;
    transition: fill 0.25s ease, transform 0.5s ease;
    position: absolute;
    z-index: 2;
  }

  .icon-gear:hover {
    cursor: pointer;
    fill: rgba(1, 171, 199, 1);
    transform: rotateZ(360deg);
  }

  .settings-menu {
    position: relative;
    background-color: white;
    border-radius: 15px;
    transform: scale(0, 0);
    transition: transform 0.25s ease;
    display: flex;
    flex-direction: column;
    padding-bottom: 0.5rem;
    width: 300px;
    box-shadow: 2px 2px 2px rgba(0, 0, 0, 0.2);
  }

  .settings-menu.window {
    position: absolute;
    top: 24px;
    right: 24px;
    z-index: 12;
  }

  .settings-menu.l3rd {
    position: absolute;
    bottom: -15px;
    right: 15px;
  }

  .settings-menu.open {
    transform: scale(1,1);
    opacity: 1;
  }

  .display-mode-selector {
    padding: 0.5rem;
    margin: 0.5rem 0.5rem 0 0.5rem;
    /* opacity: 0;
    transition: opacity 0.1s ease; */
    border-radius: 15px;
    position: relative;
    box-sizing: border-box;
  }

  .display-mode-selector:hover {
    cursor: pointer;
  }

  .green-span {
    background-color: rgba(1, 171, 199, 1);
    color: white;
    border-radius: 15px;
    padding: 0.25rem 0.5rem 0.25rem 0.5rem;
  }

  .display-mode-selector-question {
    position: absolute;
    background-color: rgba(1, 171, 199, 1);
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

  .display-mode-selector-question.hovered {
    transform: scaleY(1);
  }

  .dmsq-text {
    margin: 0;
    padding: 0.5rem;
  }
</style>