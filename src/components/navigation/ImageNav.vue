<template>
  <button
    ref="closeButton"
    class="fade-in absolute right-0 top-0 z-50 m-4 h-10 w-10"
    :aria-label="translations.close"
    @click="closeWindow"
  >
    <slot name="close" />
  </button>
  <div
    class="fade-in pointer-events-none absolute bottom-1/2 right-0 z-50 flex w-full justify-between p-2"
  >
    <!-- Arrows replace the history entry, so that closing is always one step back -->
    <a
      :href="prev"
      :aria-label="translations.prev"
      v-if="prev"
      data-astro-history="replace"
      class="pointer-events-auto m-4"
    >
      <slot name="prev" />
    </a>
    <a
      :href="next"
      :aria-label="translations.next"
      v-if="next"
      data-astro-history="replace"
      class="pointer-events-auto m-4 ml-auto"
    >
      <slot name="next"
    /></a>
  </div>
  <slot />
</template>

<script setup>
import { ref, onMounted } from "vue";

const props = defineProps({
  folderPrev: {
    type: String,
    required: false,
  },
  folderNext: {
    type: String,
    required: false,
  },
  translations: {
    type: Object,
    required: false,
  },
});

const closeButton = ref(null);
const next = ref(props.folderNext);
const prev = ref(props.folderPrev);

const closeWindow = () => {
  // Astro counts the pages visited on this site. 0 means the viewer was opened directly.
  if (window.history.state?.index > 0) window.history.back();
  else window.location.assign("/galerie");
};

onMounted(() => {
  // A gallery given in the address wins over the folder of the picture
  const urlParams = new URLSearchParams(window.location.search);
  const gallery = urlParams.get("gallery")?.split(",");
  if (gallery) {
    const index = parseInt(urlParams.get("index"));
    const link = (i) =>
      gallery[i] &&
      `${gallery[i]}?index=${i}&gallery=${urlParams.get("gallery")}`;
    next.value = link(index + 1);
    prev.value = link(index - 1);
  }

  document.addEventListener("viewer-close", closeWindow);
  const onKey = (event) => {
    if (event.key === "Escape") closeWindow();
    const arrow = { ArrowLeft: 0, ArrowRight: 1 }[event.key];
    if (arrow === undefined) return;
    const label = [props.translations.prev, props.translations.next][arrow];
    document.querySelector(`a[aria-label="${label}"]`)?.click();
  };
  document.addEventListener("keydown", onKey);
  // Page transitions do not unmount this component, so remove the listeners by hand
  document.addEventListener(
    "astro:before-swap",
    () => {
      document.removeEventListener("viewer-close", closeWindow);
      document.removeEventListener("keydown", onKey);
    },
    { once: true },
  );
});
</script>

<style>
.fade-in2 {
  animation: fadeIn 0.5s;
}
@keyframes fadeIn {
  0% {
    opacity: 0;
  }
  100% {
    opacity: 1;
  }
}
</style>
