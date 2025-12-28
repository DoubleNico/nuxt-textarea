<template>
  <div class="emoji-menu">
    <button
      v-for="(item, index) in items"
      :key="index"
      :class="{ 'is-selected': index === selectedIndex }"
      @click="selectItem(index)"
    >
      <img
        v-if="item.fallbackImage"
        :src="item.fallbackImage"
        alt="emoji"
        class="emoji-img"
      />
      <span v-else class="emoji-char">{{ item.emoji }}</span>
      <span class="emoji-name">:{{ item.name }}:</span>
    </button>
  </div>
</template>

<script setup lang="ts">
import type { SuggestionKeyDownProps } from "@tiptap/suggestion";

interface EmojiItem {
  name: string;
  emoji: string;
  fallbackImage?: string;
  shortcodes: string[];
  tags: string[];
}

const props = defineProps<{
  items: EmojiItem[];
  command: (item: { name: string }) => void;
}>();

const selectedIndex = ref(0);

const selectItem = (index: number) => {
  const item = props.items[index];
  if (item) {
    props.command({ name: item.name });
  }
};

const upHandler = () => {
  selectedIndex.value =
    (selectedIndex.value + props.items.length - 1) % props.items.length;
};

const downHandler = () => {
  selectedIndex.value = (selectedIndex.value + 1) % props.items.length;
};

const enterHandler = () => {
  selectItem(selectedIndex.value);
};

watch(
  () => props.items,
  () => {
    selectedIndex.value = 0;
  }
);

defineExpose({
  onKeyDown: ({ event }: SuggestionKeyDownProps) => {
    if (event.key === "ArrowUp") {
      upHandler();
      return true;
    }

    if (event.key === "ArrowDown") {
      downHandler();
      return true;
    }

    if (event.key === "Enter") {
      enterHandler();
      return true;
    }

    return false;
  },
});
</script>

<style scoped>
@reference 'tailwindcss';
.emoji-menu {
  @apply bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg flex flex-col gap-0.5 overflow-auto p-2 max-h-60 min-w-[200px] z-50;
}

.emoji-menu button {
  @apply flex items-center gap-2 px-3 py-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700 text-left w-full transition-colors;
}

.emoji-menu button.is-selected {
  @apply bg-gray-100 dark:bg-gray-700;
}

.emoji-img {
  @apply h-4 w-4;
}

.emoji-char {
  @apply text-lg;
}

.emoji-name {
  @apply text-sm text-gray-600 dark:text-gray-400;
}
</style>
