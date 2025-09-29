<script>
  import CloseButton from "./CloseButton.svelte";
  import src from './assets/jump_ligne_cropped.png'
  let { 
    winner,
    winnerImage, 
    setWinner,
    setWinnerImage, 
    resetChoices 
  } = $props();
  function closeWinner(newWinner) {
    setWinner(newWinner);
    resetChoices();
  }
</script>

<style>
  .winner {
    position: absolute;
    z-index: 2;
    background-color: white;
    border-radius: 15px;
    width: 40%;
    height: 70%;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    box-shadow: 2px 2px 2px rgba(0, 0, 0, 0.2);
  }

  .inner-container {
    display: flex;
    flex-direction: column;
    align-items: center;
    /* justify-content: center; */
    gap: 1rem;
    max-height: 80%;
    /* border: 1px solid black; */
  }

  .winner-header {
    max-height: 30%;
    padding: 0 2rem 2rem 2rem;
  }
  
  .lower-part {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    max-height: auto;
    /* flex: 0 0 auto; */
    /* border: 1px solid blue; */
    min-height: 0;
  }

  .winner-text {
    height: auto;
    min-height: 0;
    width: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
    font-size: 24px;
  }

  .winner-img {
    padding: 2rem;
    max-height: 80%;
    max-width: 80%;
    min-height: 0;
  }

  .winner-img img {
    width: 100%;
    height: 100%;
    object-fit: contain;
  }

  .winner-winner {
    min-height: 0;
    height: auto;
    width: 100%;
    font-size: 35px;
    display: flex;
    justify-content: center;
    align-items: start;
    /* flex: 1 0 auto; */
  }

</style>

<!-- svelte-ignore a11y_missing_attribute -->
<div class="winner">
  <div class="inner-container">
    <CloseButton closeFunc={() => closeWinner('')} />
    <div class="winner-header">
      <img src={src} alt='Branding Logo'>
    </div>

    <div class="lower-part">
      <div class="winner-text">
        And the winner is... 
      </div>
      {#if winnerImage}
        <div class="winner-img">
          <img src={winnerImage}/>
        </div>
      {/if}
      <div class="winner-winner"
        style:margin-top={winnerImage ? "" : "2rem"}>
        {winner}
      </div>
    </div>
    </div>
</div>