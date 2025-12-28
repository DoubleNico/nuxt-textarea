import { Extension } from "@tiptap/core";
import Suggestion from "@tiptap/suggestion";
import { VueRenderer } from "@tiptap/vue-3";
import tippy from "tippy.js";
import SlashCommand from "~/components/SlashCommand.vue";
import type { Editor, Range } from "@tiptap/vue-3";

interface CommandItem {
  title: string;
  description?: string;
  icon: string;
  command: ({ editor, range }: { editor: Editor; range: Range }) => void;
}

export default Extension.create({
  name: "slashCommand",

  addOptions() {
    return {
      suggestion: {
        char: "/",
        command: ({
          editor,
          range,
          props,
        }: {
          editor: Editor;
          range: Range;
          props: CommandItem;
        }) => {
          props.command({ editor, range });
        },
      },
    };
  },

  addProseMirrorPlugins() {
    return [
      Suggestion({
        editor: this.editor,
        ...this.options.suggestion,
        items: ({ query }: { query: string }) => {
          const commands: CommandItem[] = [
            {
              title: "Heading 1",
              description: "Large section heading",
              icon: "mdi:format-header-1",
              command: ({ editor, range }) => {
                editor
                  .chain()
                  .focus()
                  .deleteRange(range)
                  .setNode("heading", { level: 1 })
                  .run();
              },
            },
            {
              title: "Heading 2",
              description: "Medium section heading",
              icon: "mdi:format-header-2",
              command: ({ editor, range }) => {
                editor
                  .chain()
                  .focus()
                  .deleteRange(range)
                  .setNode("heading", { level: 2 })
                  .run();
              },
            },
            {
              title: "Heading 3",
              description: "Small section heading",
              icon: "mdi:format-header-3",
              command: ({ editor, range }) => {
                editor
                  .chain()
                  .focus()
                  .deleteRange(range)
                  .setNode("heading", { level: 3 })
                  .run();
              },
            },
            {
              title: "Bullet List",
              description: "Create a bulleted list",
              icon: "mdi:format-list-bulleted",
              command: ({ editor, range }) => {
                editor
                  .chain()
                  .focus()
                  .deleteRange(range)
                  .toggleBulletList()
                  .run();
              },
            },
            {
              title: "Numbered List",
              description: "Create a numbered list",
              icon: "mdi:format-list-numbered",
              command: ({ editor, range }) => {
                editor
                  .chain()
                  .focus()
                  .deleteRange(range)
                  .toggleOrderedList()
                  .run();
              },
            },
            {
              title: "Task List",
              description: "Create a task list with checkboxes",
              icon: "mdi:format-list-checks",
              command: ({ editor, range }) => {
                editor
                  .chain()
                  .focus()
                  .deleteRange(range)
                  .toggleTaskList()
                  .run();
              },
            },
            {
              title: "Code Block",
              description: "Create a code block with syntax highlighting",
              icon: "mdi:code-braces",
              command: ({ editor, range }) => {
                editor
                  .chain()
                  .focus()
                  .deleteRange(range)
                  .toggleCodeBlock()
                  .run();
              },
            },
            {
              title: "Table",
              description: "Insert a table",
              icon: "mdi:table",
              command: ({ editor, range }) => {
                editor
                  .chain()
                  .focus()
                  .deleteRange(range)
                  .insertTable({ rows: 3, cols: 3, withHeaderRow: true })
                  .run();
              },
            },
            {
              title: "Blockquote",
              description: "Insert a quote block",
              icon: "mdi:format-quote-close",
              command: ({ editor, range }) => {
                editor
                  .chain()
                  .focus()
                  .deleteRange(range)
                  .toggleBlockquote()
                  .run();
              },
            },
            {
              title: "Horizontal Rule",
              description: "Insert a horizontal divider",
              icon: "mdi:minus",
              command: ({ editor, range }) => {
                editor
                  .chain()
                  .focus()
                  .deleteRange(range)
                  .setHorizontalRule()
                  .run();
              },
            },
            {
              title: "Image",
              description: "Insert an image",
              icon: "mdi:image",
              command: ({ editor, range }) => {
                const url = window.prompt("Enter image URL");
                if (url) {
                  editor
                    .chain()
                    .focus()
                    .deleteRange(range)
                    .setImage({ src: url })
                    .run();
                }
              },
            },
          ];

          return commands.filter((item) =>
            item.title.toLowerCase().startsWith(query.toLowerCase())
          );
        },
        render: () => {
          let component: VueRenderer;
          let popup: ReturnType<typeof tippy> | null = null;

          return {
            onStart: (
              props: Parameters<
                NonNullable<Parameters<typeof Suggestion>[0]["render"]>
              >[0]["onStart"] extends (props: infer P) => void
                ? P
                : never
            ) => {
              component = new VueRenderer(SlashCommand, {
                props,
                editor: props.editor,
              });

              if (!props.clientRect) {
                return;
              }

              const rect = props.clientRect();
              if (!rect) return;

              popup = tippy(document.body, {
                getReferenceClientRect: () => rect,
                appendTo: () => document.body,
                content: component.element,
                showOnCreate: true,
                interactive: true,
                trigger: "manual",
                placement: "bottom-start",
              });
            },
            onUpdate(
              props: Parameters<
                NonNullable<Parameters<typeof Suggestion>[0]["render"]>
              >[0]["onUpdate"] extends (props: infer P) => void
                ? P
                : never
            ) {
              component.updateProps(props);

              if (!props.clientRect || !popup) {
                return;
              }

              const rect = props.clientRect();
              if (!rect) return;

              (popup as any).setProps({
                getReferenceClientRect: () => rect,
              });
            },
            onKeyDown(
              props: Parameters<
                NonNullable<Parameters<typeof Suggestion>[0]["render"]>
              >[0]["onKeyDown"] extends (props: infer P) => boolean | void
                ? P
                : never
            ) {
              if (props.event.key === "Escape") {
                popup?.[0]?.hide();
                return true;
              }

              return component.ref?.onKeyDown(props);
            },
            onExit() {
              popup?.[0]?.destroy();
              component.destroy();
            },
          };
        },
      }),
    ];
  },
});
