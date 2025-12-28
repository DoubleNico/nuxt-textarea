import { computePosition } from "@floating-ui/dom";

interface EmojiItem {
  name: string;
  emoji: string;
  fallbackImage?: string;
  shortcodes: string[];
  tags: string[];
}

export default {
  items: ({ editor, query }: { editor: any; query: string }) => {
    return editor.storage.emoji.emojis
      .filter(({ shortcodes, tags }: EmojiItem) => {
        return (
          shortcodes.find((shortcode) =>
            shortcode.startsWith(query.toLowerCase())
          ) || tags.find((tag) => tag.startsWith(query.toLowerCase()))
        );
      })
      .slice(0, 10);
  },

  render: () => {
    let element: HTMLElement;
    let selectedIndex = 0;
    let items: EmojiItem[] = [];
    let selectCallback: ((item: { name: string }) => void) | null = null;

    const createEmojiMenu = () => {
      element = document.createElement("div");
      element.className =
        "emoji-menu bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg flex flex-col gap-0.5 overflow-auto p-2 max-h-60 min-w-[200px] z-50";
      element.style.position = "absolute";
      return element;
    };

    const updateMenu = (newItems: EmojiItem[]) => {
      items = newItems;
      selectedIndex = 0;

      element.innerHTML = "";

      items.forEach((item, index) => {
        const button = document.createElement("button");
        button.className =
          "flex items-center gap-2 px-3 py-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700 text-left w-full transition-colors";
        button.type = "button";

        if (index === selectedIndex) {
          button.classList.add("bg-gray-100", "dark:bg-gray-700");
        }

        if (item.fallbackImage) {
          const img = document.createElement("img");
          img.src = item.fallbackImage;
          img.alt = "emoji";
          img.className = "h-4 w-4";
          button.appendChild(img);
        } else {
          const emojiSpan = document.createElement("span");
          emojiSpan.className = "text-lg";
          emojiSpan.textContent = item.emoji;
          button.appendChild(emojiSpan);
        }

        const nameSpan = document.createElement("span");
        nameSpan.className = "text-sm text-gray-600 dark:text-gray-400";
        nameSpan.textContent = `:${item.name}:`;
        button.appendChild(nameSpan);

        button.addEventListener("click", () => {
          selectCallback?.({ name: item.name });
        });

        element.appendChild(button);
      });
    };

    const updateSelectedIndex = (index: number) => {
      selectedIndex = index;
      const buttons = element.querySelectorAll("button");
      buttons.forEach((btn, i) => {
        if (i === selectedIndex) {
          btn.classList.add("bg-gray-100", "dark:bg-gray-700");
        } else {
          btn.classList.remove("bg-gray-100", "dark:bg-gray-700");
        }
      });
    };

    const repositionComponent = (clientRect: DOMRect | null) => {
      if (!element || !clientRect) return;

      const virtualElement = {
        getBoundingClientRect() {
          return clientRect;
        },
      };

      computePosition(virtualElement, element, {
        placement: "bottom-start",
      }).then((pos) => {
        Object.assign(element.style, {
          left: `${pos.x}px`,
          top: `${pos.y}px`,
        });
      });
    };

    return {
      onStart: (props: any) => {
        element = createEmojiMenu();
        items = props.items || [];
        selectCallback = props.command;

        updateMenu(items);
        document.body.appendChild(element);
        repositionComponent(props.clientRect?.());
      },

      onUpdate(props: any) {
        items = props.items || [];
        selectCallback = props.command;
        updateMenu(items);
        repositionComponent(props.clientRect?.());
      },

      onKeyDown(props: any) {
        if (props.event.key === "Escape") {
          return true;
        }

        if (props.event.key === "ArrowUp") {
          const newIndex = (selectedIndex + items.length - 1) % items.length;
          updateSelectedIndex(newIndex);
          return true;
        }

        if (props.event.key === "ArrowDown") {
          const newIndex = (selectedIndex + 1) % items.length;
          updateSelectedIndex(newIndex);
          return true;
        }

        if (props.event.key === "Enter") {
          const item = items[selectedIndex];
          if (item) {
            selectCallback?.({ name: item.name });
          }
          return true;
        }

        return false;
      },

      onExit() {
        if (element && document.body.contains(element)) {
          document.body.removeChild(element);
        }
      },
    };
  },
};
