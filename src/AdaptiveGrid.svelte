<script>
  import { onMount, tick} from "svelte";
  import OwSquare from "./OWSquare.svelte";
  import IconNoVotes from "./IconNoVotes.svelte";

  let { 
    maxCols, 
    maxItems, 
    choice,
    setWinner,
    resetWinningStatuses,
    setWinnerImage
  } = $props();
  let maxItemsPerCol = $derived(maxItems/maxCols);
  let visibilities = $state(Array(choice.squares).fill(false));
  let winningStatuses = $state(Array(choice.squares).fill(false));
  $effect(() => {
    resetWinningStatuses;
    winningStatuses = Array(choice.squares).fill(false);
  })
  let itemsPerRow = $derived.by(() => {
    let rows = [];
    let counter = choice.squares;
    while (true) {
      if (counter >= maxItemsPerCol) {
        rows.push(maxItemsPerCol);
        counter -= maxItemsPerCol
        if (counter === 0) {
          break;
        }
      } else {
        rows.push(counter)
        break;
      }
    }
    return rows;
  })

  async function displaySquares() {
    let delay = 100;
    for (let i = 0; i < choice.squares; i++) {
      visibilities[i] = true;
      await new Promise(resolve => setTimeout(resolve, delay));
      if (delay > 50) {
        delay -= 10;
      }
    }
  }

  function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  async function choosingWinner(iterations, arrayOfTimes, last) {
    for (let i = 0; i < iterations; i++) {
      winningStatuses[i] = true;
      await sleep(arrayOfTimes[i]);
      if (iterations === choice.squares && !last) {
        winningStatuses[i] = false;
      } else {
        // console.log('i', i);
        if (i !== (iterations - 1) || iterations === 0) {
          winningStatuses[i] = false;
        } else {
          setWinner(choice.name);
          setWinnerImage(choice.pictureURL);
        }
      }
    }
  }

  onMount(async() => {
    await tick()
    if (visibilities.length > 0) {
      displaySquares();
    }
  })

  $effect(() => {
    if (choice.winningState === true) {
      choosingWinner(choice.iterations, choice.arrayOfTimes, choice.last);
    }
  });

</script>

<style>
  .adagrid {
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 100%;
    height: 100%;
  }

  .ag-row {
    width: 90%;
    height: 50%;
    display: flex;
    justify-content: center;
  }

  .ag-cell {
    min-width: 10%;
    display: flex;
    justify-content: center;
    align-items: center;
  }
</style>

<div class="adagrid"
  style={itemsPerRow.length === 1 ? "justify-content: center" : "justify-content: space-evenly"}>
  {#if choice.squares !== 0}
    {#each itemsPerRow as row, rowindex}
      <div class="ag-row">
        {#each { length: row }, index}
          <div class="ag-cell">
            <OwSquare 
              isVisible={visibilities.length > 0 
                ? visibilities[(rowindex * maxItemsPerCol) + index]
                : false}
              winner={winningStatuses.length > 0
                ? winningStatuses[(rowindex * maxItemsPerCol) + index]
                : false}/>
          </div>
        {/each}
      </div>
    {/each}
  {:else}
    <IconNoVotes />
  {/if}
</div>