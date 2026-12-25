<template>
    <div class="projectItem" v-bind:style='{"background-color" : (hover? project.color : "var(--light)" )}' @mouseover="hover = true" @mouseleave="hover = false">
        <h3 class="counter">{{ glyph }}</h3>
        <img :src="project.vectorImage" :class="{ blend: !darkmode }">
        <div class="projectTitle">
            <p v-if="!hover">{{ project.title }}</p>
            <p v-if="!hover">{{ project.year }}</p>
            <div v-if="hover" class="marquee" style="--tw: 22rem; --ad: 7s;">
                <span>{{ project.shortDescription }}</span>
            </div>
        </div>
    </div>
</template>

<script setup>
const props = defineProps({
    project: {
        type: Object,
        required: true
    },
    darkmode: Boolean
})

const hover = ref(false)

const onEnter = () => (hover.value = true)
const onLeave = () => (hover.value = false)

const glyph = computed(() => toGlyph(props.project.number))
</script>

<style lang="scss" scoped>

.projectItem {
        color: var(--dark);
        height: 350px;
        border: 1px solid var(--dark);
        border-radius: 10px;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        padding: .5rem;
        margin: .5rem;
        img {
            position: relative;
            height: 70%;
            align-self: center;
            margin-top: 30px;
        }
    }

// Light mode: white lines take on the colour of the card
.blend {
    mix-blend-mode: multiply;
}

.projectTitle {
        width: 100%;
        height: 50px;
        border-top: solid 1px;
        display: flex;
        justify-content: space-between;
        align-items: center;
        overflow: hidden;
        p {
            margin-left: 1vw;
            margin-right: 1vw;
        }
    }

.counter {
    margin-top: 1rem;
    margin-left: 1rem;
    position: absolute;
}

.marquee span {
    display: inline-block;
    white-space: nowrap;
    width: var(--tw);
    text-shadow: var(--tw) 0 currentColor, 
                calc(var(--tw) * 2) 0 currentColor, 
                calc(var(--tw) * 3) 0 currentColor,
                calc(var(--tw) * 4) 0 currentColor;

    will-change: transform;
    animation: marquee var(--ad) linear infinite;
}


@keyframes marquee {
    0% { transform: translateX(0); }
    100% { transform: translateX(-100%); }
}

@media screen and (max-width: 600px) {
    .projectTitle {
        p {
            margin-left: 3vw;
            margin-right: 3vw;
        }
    }
    .projectItem {
        margin: 0rem;
        margin-bottom: 1rem;
    }
}
</style>