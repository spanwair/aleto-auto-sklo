<template>
  <div
    ref="container"
    class="z-20 grid h-full max-h-screen w-full place-items-center justify-center overflow-hidden"
    @pointerdown.capture="pressed = $event.target"
    @click="onClick"
  >
    <div @wheel="panzoom.zoomWithWheel">
      <div ref="zoom" class="max-w-screen relative max-h-screen">
        <slot />
      </div>
    </div>
  </div>
</template>
<script setup>
import * as PanzoomPkg from "@panzoom/panzoom";
const Panzoom = PanzoomPkg.default || PanzoomPkg;

import { ref, onMounted } from "vue";
const zoom = ref(null);
const container = ref(null);
const panzoom = ref(null);
let pressed = null;
// Close only if the press and the release were both beside the picture,
// so that dragging a zoomed picture never closes the viewer
const onClick = (event) => {
  if (event.target.tagName !== "IMG" && pressed?.tagName !== "IMG") {
    container.value.dispatchEvent(
      new CustomEvent("viewer-close", { bubbles: true }),
    );
  }
};
const props = defineProps({
  alt: {
    type: String,
    required: true,
  },
});
onMounted(() => {
  panzoom.value = Panzoom(zoom.value, {
    maxScale: 5,
    minScale: 0.8,
    overflow: "visible",
  });
});
</script>
