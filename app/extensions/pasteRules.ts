import { Extension } from "@tiptap/core";
import { Plugin, PluginKey } from "@tiptap/pm/state";

export const CustomPasteRules = Extension.create({
  name: "customPasteRules",

  addProseMirrorPlugins() {
    return [
      new Plugin({
        key: new PluginKey("autoLinkPaste"),
        props: {
          handlePaste: (view, event) => {
            const text = event.clipboardData?.getData("text/plain");
            if (!text) return false;

            const urlPattern =
              /^https?:\/\/(www\.)?[-a-zA-Z0-9@:%._\\+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()@:%_\\+.~#?&//=]*)$/;
            if (urlPattern.test(text.trim())) {
              const { from, to } = view.state.selection;
              if (from !== to) {
                this.editor
                  .chain()
                  .focus()
                  .setLink({ href: text.trim() })
                  .run();
                return true;
              }
            }
            return false;
          },
        },
      }),
    ];
  },
});
