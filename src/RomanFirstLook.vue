<template>
  <v-app
    id="app"
    :style="cssVars"
  >
    <splash-screen
      title="Coming Soon!"
      :css-vars="cssVars"
    ></splash-screen>

  </v-app>
</template>

<script setup lang="ts">
import { ref, computed } from "vue";
import { useTheme } from "vuetify";

const theme = useTheme();

const accentColor = computed(() => theme.global.current.value.colors.primary);
const accentColor2 = computed(() => theme.global.current.value.colors.secondary);
const thumbnailColor = computed(() => theme.global.current.value.colors["surface-light"]);

const cssVars = computed(() => {
  return {
    "--accent-color": accentColor.value,
    "--accent-color2": accentColor2.value,
    "--thumbnail-color": thumbnailColor.value,
  };
});
</script>

<style lang="less">
@import url("https://fonts.googleapis.com/css2?family=Source+Sans+3:ital,wght@0,200..900;1,200..900&display=swap");

:root {
  --default-font-size: clamp(0.7rem, min(1.7vh, 1.7vw), 1.1rem);
  --default-line-height: clamp(1rem, min(2.2vh, 2.2vw), 1.6rem);
}

html {
  height: 100%;
  margin: 0;
  padding: 0;
  overflow: hidden;

  -ms-overflow-style: none;
  scrollbar-width: none;

  &::-webkit-scrollbar {
    display: none;
  }
  scrollbar-color: rgb(var(--v-theme-color-tone-1)) transparent;
}

body {
  position: fixed;
  width: 100%;
  height: 100%;
  margin: 0;
  padding: 0;
  overflow: hidden;

  font-family: "Source Sans 3", Helvetica, sans-serif;
  font-weight: regular;
  color: rgb(var(--v-theme-on-background));

  &.kiosk {
    a {
      pointer-events: none !important;
      text-decoration: none !important;
    }
  }
}
</style>
