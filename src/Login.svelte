<script>
  let { setChannel } = $props();
  let isFocused = $state(false);
  let channelName = $state("");
  let inputTarget;
  
  async function changeChannel() {
    let cleanedChannelName = channelName.toLowerCase();
    cleanedChannelName = cleanedChannelName.replace(/^https?:\/\/(www\.)?twitch\.tv\//, "");
    setChannel(cleanedChannelName);
    await window.electronBackend.openWebSocket();
  }

  function pressEnter(event) {
    if (event.key === "Enter") {
      changeChannel();
    }
  }
</script>

<style>
  .login {
    z-index: 1;
    position: absolute;
    width: 40%;
    height: 50%;
    border: 1px solid black;
    background-color: white;
    display: flex;
    justify-content: center;
    align-items: center;
    border-radius: 15px;
  }

  .login-container {
    border: 1px solid white;
    width: 80%;
    height: 80%;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    background-color: white;
  }

  .login-please {
    margin-bottom: 1rem;
  }

  .input-line {
    position: relative;
    z-index: 1;
    width: 90%;
    display: flex;
    justify-content: start;
    margin-bottom: 2rem;
  }

  .login-input {
    width: 100%;
    height: 40px;
    border-radius: 15px;
    border: 1px solid grey;
    outline: none;
    padding-left: 0.5rem;
    background-color: white;
    color: grey;
  }

  .login-text {
    z-index: 2;
    position: absolute;
    color: grey;
    background-color: white;
    transition: top 0.2s ease;
    margin: 0;
    margin-left: 1rem;
    height: 50%;
    top: 25%;
    text-align: center;
    display: flex;
    align-items: center;
  }

  .input-label {
    top: -25%;
    padding: 0 0.5rem 0 0.5rem;
    margin-left: 0.5rem;
  }

  .login-start {
    border-radius: 15px;
    border: 1px solid #9fa1a0;
    color: #9fa1a0;
    padding: 0.5rem;
    font-size: 16px;
    background-color: #d1d1d1;
  }

  .login-ready {
    border-radius: 15px;
    border: 1px solid white;
    padding: 0.5rem;
    font-size: 16px;
    color: white;
    background-color: #83c9b0;
  }

  .login-ready:hover {
    cursor: pointer;
  }
</style>

<div class="login">
  <div class="login-container">
    <div class="login-please">
      Please provide your Twitch channel
    </div>
    <div class="input-line">
      <input 
      type="text" 
      class="login-input"
      onfocus={() => isFocused = true}
      onblur={() => isFocused = false}
      onkeypress={pressEnter}
      bind:value={channelName}
      bind:this={inputTarget}/>
      <!-- svelte-ignore a11y_click_events_have_key_events -->
      <!-- svelte-ignore a11y_no_static_element_interactions -->
      <div class="login-text {isFocused || channelName !== "" ? 'input-label' : ''}"
        onclick={() => inputTarget.focus()}>
        Channel
      </div>
    </div>
    <button 
      class={channelName === "" ? "login-start" : 'login-ready'}
      onclick={() => changeChannel()}>
      Get started
    </button>
  </div>
</div>