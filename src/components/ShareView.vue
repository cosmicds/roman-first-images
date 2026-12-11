<template>
  <v-dialog
    v-model="show"
    max-width="480px"
  >
    <!-- the button that opens it: pass your own in the default slot and bind `props` to it -->
    <template #activator="{ props: activatorProps }">
      <slot :props="activatorProps">
        <v-btn
          v-bind="activatorProps"
          prepend-icon="mdi-share-variant"
          variant="tonal"
          size="small"
        >
          Share this view
        </v-btn>
      </slot>
    </template>

    <v-card title="Share this view">
      <template #append>
        <v-btn
          icon="mdi-close"
          variant="text"
          size="small"
          aria-label="Close"
          @click="show = false"
        />
      </template>
      <v-card-text>
        <a
          class="share-view-image"
          :href="image"
          :download="filename"
        >
          <img
            :src="image"
            alt="This view of the sky"
          />
        </a>
        <div class="share-view-actions">
          <v-btn
            :href="image"
            :download="filename"
            prepend-icon="mdi-download"
            variant="tonal"
            size="small"
          >
            Download image
          </v-btn>
          <!-- the system share sheet (messages, mail, Save Image...), where the browser can share files -->
          <v-btn
            v-if="canShareFile"
            prepend-icon="mdi-share-variant"
            variant="tonal"
            size="small"
            @click="shareImage"
          >
            Share image
          </v-btn>
        </div>
        <v-text-field
          :model-value="link"
          label="Link to this view"
          readonly
          density="compact"
          variant="outlined"
          hide-details
        >
          <template #append-inner>
            <share-button
              :source="link"
              :tooltip="false"
              alert-text="Link copied!"
              aria-label="Copy the link"
            />
          </template>
        </v-text-field>
      </v-card-text>
    </v-card>
  </v-dialog>
</template>

<script setup lang="ts">
import { computed, ref, watch } from "vue";
import { useShare } from "@vueuse/core";
import { ShareButton } from "@cosmicds/vue-toolkit";
import { useShareView } from "../composables/useShareView";

const props = withDefaults(defineProps<{ filename?: string }>(), {
  filename: "roman-first-images.png",
});

const { viewUrl, captureImage } = useShareView();
const { share, isSupported: canShare } = useShare();

const show = ref(false);
const link = ref("");
const image = ref("");
// ready before Share is pressed, as the share sheet has to open straight from the press
const file = ref<File | null>(null);

// taken as the dialog opens, so they're what was on screen as the button was pressed
watch(show, async (open) => {
  if (!open) {
    return;
  }
  link.value = viewUrl();
  image.value = captureImage();
  const blob = await (await fetch(image.value)).blob();
  file.value = new File([blob], props.filename, { type: "image/png" });
});

const canShareFile = computed(() => canShare.value && file.value !== null && navigator.canShare?.({ files: [file.value] }));

function shareImage() {
  if (file.value) {
    share({ files: [file.value] }).catch(() => {});
  }
}
</script>

<style scoped lang="less">
// sized to the image (tall on a phone, wide on a computer), so there are no bars beside it
.share-view-image {
  display: block;
  width: fit-content;
  max-width: 100%;
  margin: 0 auto;
  border: 1px solid rgb(var(--v-theme-secondary));
  border-radius: 4px;
  overflow: hidden;

  img {
    display: block;
    max-width: 100%;
    max-height: 50dvh;
  }
}

.share-view-actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px;
  margin: 8px 0 16px;
}
</style>
