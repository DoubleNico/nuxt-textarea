<script setup lang="ts">
import type { SuggestionKeyDownProps } from "@tiptap/suggestion";
import type { Editor, Range } from "@tiptap/vue-3";

interface CommandItem {
  title: string;
  description?: string;
  icon: string;
  command: ({ editor, range }: { editor: Editor; range: Range }) => void;
}

const props = defineProps<{
  items: CommandItem[];
  command: (item: CommandItem) => void;
}>();

const selectedIndex = ref(0);

const selectItem = (index: number) => {
  const item = props.items[index];
  if (item) {
    props.command(item);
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

watch(
  () => props.items,
  () => {
    selectedIndex.value = 0;
  }
);
</script>

<template>
  <div class="slash-command-menu">
    <button
      v-for="(item, index) in items"
      :key="index"
      class="slash-command-item"
      :class="{ 'is-selected': index === selectedIndex }"
      @click="selectItem(index)"
    >
      <Icon :name="item.icon" class="text-lg" />
      <div class="flex-1 text-left">
        <div class="font-medium text-sm">{{ item.title }}</div>
        <div v-if="item.description" class="text-xs text-gray-500">
          {{ item.description }}
        </div>
      </div>
    </button>
  </div>
</template>
