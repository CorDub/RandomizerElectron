<script>
  import DoubleStateButton from "./DoubleStateButton.svelte";
  import DivToInput from "./DivToInput.svelte";
  let { 
    isSettingsOpen,
    imageMode = "background",
    setImageMode = () => {},
    setChoice,
    index,
    resizeRatio,
    displayMode = "window",
    extraFunc = () => {},
    } = $props();

    function changeImageMode() {
      if (imageMode === "background") {
        setImageMode("window")
      } else if (imageMode === "window") {
        setImageMode("background")
      } else {
        console.log("input not recognized")
      }
    }
</script>

<div class={`
  ccs-menu
  ${isSettingsOpen && "open"}
  `}>
  <div class="ccs-anchor">
    <DivToInput 
      defaultText={"Change picture"}
      {setChoice}
      variableToAssign={"pictureURL"}
      {index}
      {resizeRatio}
      textColor={"black"}
      baseFontSize={16}
      label={"Picture URL"}
      alignment={"start"}
      backgroundColorOnHover={"rgba(1, 171, 199, 1)"}
      additionalDefaultStyling={`
        font-family: 'Mulish', sans-serif; 
        font-weight: 600;
        `}
        extraFunc={extraFunc}/>
    {#if displayMode === "window"}
      <DoubleStateButton 
        buttonText={ imageMode === "background"
          ? "Picture mode: <span class='blue-span'>Background</span>"
          : "Picture mode: <span class='blue-span'>Window</span>"}
        extraInfo={"Change mode?"}
        {resizeRatio}
        clickFunction={() => changeImageMode()}/>
    {/if}
  </div>
</div>

<style>
  .ccs-anchor {
    position: absolute;
    bottom: 0px;
    left: 0px;
    border-radius: 15px;
    background-color: white;
    border-radius: 15px;
    padding: 0.5rem;
    width: 250px;
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
  }

  .ccs-menu {
    position: relative;
    bottom: -5px;
    left: 7px;
    transform: scale(0, 0);
    transform-origin: bottom left;
    transition: transform 0.2s ease;
    z-index: 20;
  }

  .ccs-menu.open {
    transform: scale(1, 1);
  }

  .ccs-text {
    margin: 0;
    color: black;
    text-shadow: none;
    /* padding: 0.25rem 0.5rem 0.25rem 0.5rem; */
    padding: 0.5rem;
  }

  .ccs-text:hover {
    background-color: rgba(1, 171, 199, 1);
    color: white;
    cursor: pointer;
    border-radius: 15px;
  }

  .blue-span {
    background-color: rgba(1, 171, 199, 1);
    color: white;
    padding: 0.25rem 0.5rem 0.25rem 0.5rem;
    border-radius: 15px;
  }
</style>