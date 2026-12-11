<template>
  <v-container class="pa-0">
    <h1>{{ title }}</h1>
    <!-- eslint-disable-next-line vue/no-v-html -->
    <div
      v-if="place?.htmlDescription"
      class="tell-me-more-description"
      v-html="place.htmlDescription"
    ></div>
    <p v-else>
      More about this image is coming soon.
    </p>
    <v-spacer class="end-spacer"></v-spacer>
  </v-container>
</template>

<script setup lang="ts">
import type { Place } from "@wwtelescope/engine";

const props = defineProps<{
  title: string;
  /** the tour's main place; its wtml description is the text here */
  place?: Place;
}>();
</script>

<style scoped lang="less">
.tell-me-more-comparisons {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  margin-block: 1rem;
}

.comparison-preview {
  width: 3rem;
  height: 2rem;
  margin-right: 0.5rem;
  border-radius: 3px;
  flex: none;
}
</style>
