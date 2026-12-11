<template>
  <a
    :href="href"
    target="_blank"
    rel="noopener noreferrer"
  ><slot></slot> <v-icon
    icon="mdi-open-in-new"
    size="0.8em"
    aria-hidden="true"
  ></v-icon></a>
</template>

<script setup lang="ts">
/** A link that opens in a new tab, with a small "open in new" icon after its text. */
defineProps<{
  href: string;
}>();
</script>
