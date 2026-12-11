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
    <div
      v-if="showAlternate"
    >
      <v-switch
        v-model="alternate"
        label="Show alternate image"
      ></v-switch>
      <div v-if="alternateText">
        {{ alternateText }}
      </div>
    </div>
    <div
      v-if="comparisons.length"
      class="tell-me-more-comparisons"
    >
      <v-select
        v-model="selected"
        :items="comparisons"
        item-title="name"
        item-value="key"
        label="Compare with"
        density="compact"
        variant="outlined"
        hide-details
        clearable
      >
        <template #item="{ props: itemProps, item }">
          <v-list-item v-bind="itemProps">
            <template #prepend>
              <imageset-preview
                v-if="item.raw.place"
                class="comparison-preview"
                :place="item.raw.place"
              />
            </template>
          </v-list-item>
        </template>
        <template #selection="{ item }">
          <imageset-preview
            v-if="item.raw.place"
            class="comparison-preview"
            :place="item.raw.place"
          />
          {{ item.title }}
        </template>
      </v-select>
      <template v-if="selectedComparison">
        <crossfade-slider
          v-model="comparisonOpacity"
          min-label="Roman"
          :max-label="selectedComparison.shortName"
          reverse
        />
        <!-- eslint-disable-next-line vue/no-v-html -->
        <div
          v-if="selectedComparison.description"
          class="comparison-description"
          v-html="selectedComparison.description"
        ></div>
      </template>
    </div>
    <v-spacer class="end-spacer"></v-spacer>
  </v-container>
</template>

<script setup lang="ts">
import { computed } from "vue";
import type { Place } from "@wwtelescope/engine";
import type { ComparisonKey } from "../disembargo";
import type { ComparisonOption } from "../types";

const props = withDefaults(defineProps<{
  title: string;
  /** the tour's main place; its wtml description is the text here */
  place?: Place;
  comparisons: ComparisonOption[];
  showAlternate?: boolean;
  alternateText?: string;
}>(), {
  showAlternate: false,
});

/** the picked comparison's key, null for none */
const selected = defineModel<ComparisonKey | null>("selected", { default: null });
const alternate = defineModel<boolean>("alternate", { default: false });
/** the comparison's opacity over Roman: 0 shows Roman, 1 the comparison */
const comparisonOpacity = defineModel<number>("comparisonOpacity", { required: true });

const selectedComparison = computed(() => props.comparisons.find((c) => c.key === selected.value));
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
