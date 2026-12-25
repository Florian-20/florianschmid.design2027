<template>
  <div>
    <TopNav :darkmode="darkmode" 
            :loading="loading" 
            @switch-mode="onSwitch" 
            v-bind:style='{"--light" : (darkmode? "#151515" : "#f5f5f5" ), "--dark" : (darkmode? "#f5f5f5" : "#151515"), "color" : "var(--dark)"}'/>
    <NuxtPage :darkmode="darkmode" 
              :loading="loading" 
              @switch-mode="onSwitch" 
              v-bind:style='{"--light" : (darkmode? "#151515" : "#f5f5f5" ), "--dark" : (darkmode? "#f5f5f5" : "#151515"), "background-color" : "var(--light)", "color" : "var(--dark)"}'/>
    <div class="grain" aria-hidden="true"></div>
  </div>
</template>

<script setup>

const darkmode = useState('darkmode', () => false)
const loading = useState('loading', () => true)


const onSwitch = () => {
    darkmode.value = !darkmode.value
}

const setLoading = (value) => {
    loading.value = value
}

onMounted(() => {
    const hour = new Date().getHours()
    if (hour >= 18 || hour <= 8) {
        darkmode.value = true
    }

    setTimeout(() => setLoading(false), 3000)
})

</script>


<style lang="scss">

@font-face {
    font-family: 'Neue Machina Regular';
    src: url('assets/fonts/NeueMachina-Regular.eot') format('embedded-opentype'),
         url('assets/fonts/NeueMachina-Regular.woff2') format('woff2'), 
         url('assets/fonts/NeueMachina-Regular.woff') format('woff'); 
    font-weight: 600;
    font-style: normal;
    font-display: auto;
}

@font-face {
  font-family: 'Neue Machina Ultrabold';
  src: url('assets/fonts/NeueMachina-Ultrabold.eot') format('embedded-opentype'),
       url('assets/fonts/NeueMachina-Ultrabold.woff') format('woff'),
       url('assets/fonts/NeueMachina-Ultrabold.woff2') format('woff2');
  font-weight: 400;
  font-style: normal;
  font-display: auto;
}

strong {
  font-family: 'Neue Machina Ultrabold';
  font-weight: 200;
}

// --- Headers --- // 

html,
body {
  width: 100%;
  height: 100%;
  margin: 0;
  padding: 0;
  font-family: "Neue Machina Regular";
  font-size: 16px;
  line-height: 17px;
  -webkit-tap-highlight-color: transparent;
  -moz-user-select: none;
  -ms-user-select: none;
  user-select: none;
}

h1 {
  font-family: "Neue Machina Ultrabold";
  font-size: 160px;
  line-height: 150px;
  text-align: center;
  text-transform: uppercase;
  margin: 0;
}

h2 {
  font-family: "Neue Machina Ultrabold";
  font-size: 100px;
  line-height: 1.15;
  margin: 0;
  text-align: left;
  text-transform: uppercase;
}

h3 {
  font-family: "Neue Machina Regular";
  font-size: 23px;
  line-height: 22px;
  text-align: left;
  margin: 0;
  text-transform: uppercase;
}

p {
  font-family: "Neue Machina Regular";
  font-size: 18px;
  line-height: 1.4;
  margin: 0;
}

a {
  color: var(--dark);
  margin: 0;
  font-family: "Neue Machina Regular";
  font-size: 16px;
  line-height: 17px;
  text-decoration: none;
  text-transform: uppercase;
  letter-spacing: 0.2px;
}

// --- Responsiv --- //

@media screen and (max-width: 1600px) {
  html,
  body {
    font-size: 16px;
  }
  h1 {
    font-size: 120px;
  }
  h2 {
    font-size: 80px;
  }
}

@media screen and (max-width: 990px) {
  h1 {
    font-size: 90px;
    line-height: 1.15;
  }
  h2 {
    font-size: 27px;
    line-height: 1.15;
  }
}

// ---- General Style --- //

// Overlay above everything incl. navigation (z-index 1000), clicks pass through
.grain {
  position: fixed;
  inset: 0;
  overflow: hidden;
  z-index: 9999;
  pointer-events: none;
}

.grain:before {
  content: "";
  position: absolute;
  inset: -10rem;
  background-image: url("./assets/images/noise.png");
  opacity: .3;
  animation: noise 1s steps(2) infinite;
}

@keyframes noise {
 0% {
  transform:translate3d(0,9rem,0)
 }
 10% {
  transform:translate3d(-1rem,-4rem,0)
 }
 20% {
  transform:translate3d(-8rem,2rem,0)
 }
 30% {
  transform:translate3d(9rem,-9rem,0)
 }
 40% {
  transform:translate3d(-2rem,7rem,0)
 }
 50% {
  transform:translate3d(-9rem,-4rem,0)
 }
 60% {
  transform:translate3d(2rem,6rem,0)
 }
 70% {
  transform:translate3d(7rem,-8rem,0)
 }
 80% {
  transform:translate3d(-9rem,1rem,0)
 }
 90% {
  transform:translate3d(6rem,-5rem,0)
 }
 to {
  transform:translate3d(-7rem,0,0)
 }
}

// ---- Project rules --- ----//
// ---- Responsive --- //


@media screen and (max-width: 1600px) {
  html,
  body {
    font-size: 16px;
  }
}

@media screen and (max-width: 990px) {

}

@media screen and (max-width: 600px) {
  
}

</style>