<script>
  import { onMount } from "svelte";
  import src from './assets/jump_prod_small_white.png'
  let { displayMode } = $props();
  let brandLogo = $state();
  let brandLogoWidthOffset = $state(-50);
  let brandLogoHeightOffset = $state(-50);
  let forceRender = $state(false);

  onMount(async() => {
    // await tick();
    if (brandLogo) {
      brandLogoWidthOffset = - (Math.round(brandLogo.offsetWidth / 3));
      brandLogoHeightOffset = - (Math.round(brandLogo.offsetHeight / 3));
    }
    forceRender = !forceRender;
  })
</script>

<div 
  class={ displayMode === "Lower Third" ? "lower-third-branding" : "top-left-branding" }
  >
  <img 
    src={src} 
    alt="Top Left Branding" 
    class="brand-logo"
    bind:this={brandLogo}/>
</div>

<style>
  .top-left-branding {
    position: absolute;
    top: -50px;
    left: -50px;
    padding: 1rem;
    z-index: 2;
    border-radius: 15px;
    background-color: rgba(1, 171, 199, 1);
    box-shadow: 2px 2px 2px 2px rgba(0, 0, 0, 0.2);
  } 

  .lower-third-branding {
    position: absolute;
    top: -50px;
    left: 0px;
    height: 50px;
    border-top-right-radius: 15px;
    border-bottom-right-radius: 15px;
    background-color: rgba(1, 171, 199, 1);
    max-width: 30%;
    padding: 0.5rem;
  }

  .brand-logo {
    max-width: 100%;
    max-height: 100%;
    object-fit: contain;
  }
</style>