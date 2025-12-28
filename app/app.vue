<template>
  <div class="min-h-screen bg-white dark:bg-gray-950">
    <div v-if="!isLoading && editor" class="tiptap-editor">
      <EditorContent :editor="editor" />

      <BubbleMenu :editor="editor" :tippy-options="{ duration: 100 }">
        <div class="bubble-menu">
          <button
            :class="{ 'is-active': editor.isActive('bold') }"
            title="Bold"
            @click="editor.chain().focus().toggleBold().run()"
          >
            <Icon name="mdi:format-bold" />
          </button>
          <button
            :class="{ 'is-active': editor.isActive('italic') }"
            title="Italic"
            @click="editor.chain().focus().toggleItalic().run()"
          >
            <Icon name="mdi:format-italic" />
          </button>
          <button
            :class="{ 'is-active': editor.isActive('underline') }"
            title="Underline"
            @click="editor.chain().focus().toggleUnderline().run()"
          >
            <Icon name="mdi:format-underline" />
          </button>
          <button
            :class="{ 'is-active': editor.isActive('strike') }"
            title="Strikethrough"
            @click="editor.chain().focus().toggleStrike().run()"
          >
            <Icon name="mdi:format-strikethrough" />
          </button>
          <button
            :class="{ 'is-active': editor.isActive('code') }"
            title="Code"
            @click="editor.chain().focus().toggleCode().run()"
          >
            <Icon name="mdi:code-tags" />
          </button>
          <button
            :class="{ 'is-active': editor.isActive('link') }"
            title="Add Link"
            @click="setLink"
          >
            <Icon name="mdi:link-variant" />
          </button>
          <button
            v-if="editor.isActive('link')"
            title="Remove Link"
            @click="unsetLink"
          >
            <Icon name="mdi:link-variant-off" />
          </button>
          <button title="Insert Image" @click="addImage">
            <Icon name="mdi:image" />
          </button>
          <span class="w-px h-6 bg-gray-600 mx-1" />
          <button
            :class="{
              'is-active': editor.isActive('heading', { level: 2 }),
            }"
            title="Heading 2"
            @click="editor.chain().focus().toggleHeading({ level: 2 }).run()"
          >
            <Icon name="mdi:format-header-2" />
          </button>
          <button
            :class="{
              'is-active': editor.isActive('heading', { level: 3 }),
            }"
            title="Heading 3"
            @click="editor.chain().focus().toggleHeading({ level: 3 }).run()"
          >
            <Icon name="mdi:format-header-3" />
          </button>
          <span class="w-px h-6 bg-gray-600 mx-1" />
          <button
            :class="{ 'is-active': editor.isActive('bulletList') }"
            title="Bullet List"
            @click="editor.chain().focus().toggleBulletList().run()"
          >
            <Icon name="mdi:format-list-bulleted" />
          </button>
          <button
            :class="{ 'is-active': editor.isActive('orderedList') }"
            title="Ordered List"
            @click="editor.chain().focus().toggleOrderedList().run()"
          >
            <Icon name="mdi:format-list-numbered" />
          </button>
          <button
            :class="{ 'is-active': editor.isActive('taskList') }"
            title="Task List"
            @click="editor.chain().focus().toggleTaskList().run()"
          >
            <Icon name="mdi:format-list-checks" />
          </button>
          <span class="w-px h-6 bg-gray-600 mx-1" />
          <button
            :class="{ 'is-active': editor.isActive({ textAlign: 'left' }) }"
            title="Align Left"
            @click="editor.chain().focus().setTextAlign('left').run()"
          >
            <Icon name="mdi:format-align-left" />
          </button>
          <button
            :class="{ 'is-active': editor.isActive({ textAlign: 'center' }) }"
            title="Align Center"
            @click="editor.chain().focus().setTextAlign('center').run()"
          >
            <Icon name="mdi:format-align-center" />
          </button>
          <button
            :class="{ 'is-active': editor.isActive({ textAlign: 'right' }) }"
            title="Align Right"
            @click="editor.chain().focus().setTextAlign('right').run()"
          >
            <Icon name="mdi:format-align-right" />
          </button>
          <button
            :class="{ 'is-active': editor.isActive({ textAlign: 'justify' }) }"
            title="Justify"
            @click="editor.chain().focus().setTextAlign('justify').run()"
          >
            <Icon name="mdi:format-align-justify" />
          </button>
        </div>
      </BubbleMenu>

      <div v-if="editor.isActive('table')" class="table-controls">
        <div
          class="flex items-center gap-1 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 p-2"
        >
          <button
            title="Add Column Before"
            class="table-control-btn"
            @click="editor.chain().focus().addColumnBefore().run()"
          >
            <Icon name="mdi:table-column-plus-before" />
          </button>
          <button
            title="Add Column After"
            class="table-control-btn"
            @click="editor.chain().focus().addColumnAfter().run()"
          >
            <Icon name="mdi:table-column-plus-after" />
          </button>
          <button
            title="Delete Column"
            class="table-control-btn"
            @click="editor.chain().focus().deleteColumn().run()"
          >
            <Icon name="mdi:table-column-remove" />
          </button>
          <span class="w-px h-6 bg-gray-300 dark:bg-gray-600 mx-1" />
          <button
            title="Add Row Before"
            class="table-control-btn"
            @click="editor.chain().focus().addRowBefore().run()"
          >
            <Icon name="mdi:table-row-plus-before" />
          </button>
          <button
            title="Add Row After"
            class="table-control-btn"
            @click="editor.chain().focus().addRowAfter().run()"
          >
            <Icon name="mdi:table-row-plus-after" />
          </button>
          <button
            title="Delete Row"
            class="table-control-btn"
            @click="editor.chain().focus().deleteRow().run()"
          >
            <Icon name="mdi:table-row-remove" />
          </button>
          <span class="w-px h-6 bg-gray-300 dark:bg-gray-600 mx-1" />
          <button
            title="Toggle Header Row"
            class="table-control-btn"
            @click="editor.chain().focus().toggleHeaderRow().run()"
          >
            <Icon name="mdi:table-headers-eye" />
          </button>
          <button
            title="Merge Cells"
            class="table-control-btn"
            :disabled="!editor.can().mergeCells()"
            @click="editor.chain().focus().mergeCells().run()"
          >
            <Icon name="mdi:table-merge-cells" />
          </button>
          <button
            title="Split Cell"
            class="table-control-btn"
            :disabled="!editor.can().splitCell()"
            @click="editor.chain().focus().splitCell().run()"
          >
            <Icon name="mdi:table-split-cell" />
          </button>
          <span class="w-px h-6 bg-gray-300 dark:bg-gray-600 mx-1" />
          <button
            title="Delete Table"
            class="table-control-btn text-red-600 dark:text-red-400"
            @click="editor.chain().focus().deleteTable().run()"
          >
            <Icon name="mdi:table-remove" />
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
import DOMPurify from "isomorphic-dompurify";
import pako from "pako";
import { useDebounceFn } from "@vueuse/core";
import { BubbleMenu } from "@tiptap/vue-3/menus";
import { useEditor, EditorContent } from "@tiptap/vue-3";
import Emoji, { gitHubEmojis } from "@tiptap/extension-emoji";
import NodeRange from "@tiptap/extension-node-range";
import DragHandle from "@tiptap/extension-drag-handle";
import StarterKit from "@tiptap/starter-kit";
import { TableKit } from "@tiptap/extension-table";
import TableRow from "@tiptap/extension-table-row";
import TableCell from "@tiptap/extension-table-cell";
import TableHeader from "@tiptap/extension-table-header";
import Link from "@tiptap/extension-link";
import Image from "@tiptap/extension-image";
import Underline from "@tiptap/extension-underline";
import TextAlign from "@tiptap/extension-text-align";
import TaskList from "@tiptap/extension-task-list";
import TaskItem from "@tiptap/extension-task-item";
import Placeholder from "@tiptap/extension-placeholder";
import CodeBlockLowlight from "@tiptap/extension-code-block-lowlight";
import { common, createLowlight } from "lowlight";
import SlashCommand from "~/extensions/slashCommand";
import javascript from "highlight.js/lib/languages/javascript";
import typescript from "highlight.js/lib/languages/typescript";
import python from "highlight.js/lib/languages/python";
import css from "highlight.js/lib/languages/css";
import xml from "highlight.js/lib/languages/xml";
import bash from "highlight.js/lib/languages/bash";
import { CustomPasteRules } from "~/extensions/pasteRules";
import suggestion from "~/extensions/suggestions";

const content = ref("");
const isLoading = ref(true);

const MAX_CONTENT_SIZE = 5 * 1024 * 1024;

const isValidUrl = (url: string): boolean => {
  try {
    const parsed = new URL(url);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
};

const sanitizeHTML = (html: string): string => {
  return DOMPurify.sanitize(html, {
    ALLOWED_TAGS: [
      "p",
      "br",
      "strong",
      "em",
      "u",
      "s",
      "code",
      "pre",
      "h1",
      "h2",
      "h3",
      "h4",
      "h5",
      "h6",
      "ul",
      "ol",
      "li",
      "blockquote",
      "hr",
      "table",
      "thead",
      "tbody",
      "tr",
      "th",
      "td",
      "a",
      "img",
      "span",
      "div",
    ],
    ALLOWED_ATTR: [
      "href",
      "src",
      "alt",
      "title",
      "class",
      "style",
      "colspan",
      "rowspan",
      "data-type",
      "data-checked",
    ],
    ALLOWED_URI_REGEXP:
      /^(?:(?:(?:f|ht)tps?):\/\/)(?:\S+(?::\S*)?@)?(?:(?!(?:10|127)(?:\.\d{1,3}){3})(?!(?:169\.254|192\.168)(?:\.\d{1,3}){2})(?!172\.(?:1[6-9]|2\d|3[0-1])(?:\.\d{1,3}){2})(?:[1-9]\d?|1\d\d|2[01]\d|22[0-3])(?:\.(?:1?\d{1,2}|2[0-4]\d|25[0-5])){2}(?:\.(?:[1-9]\d?|1\d\d|2[0-4]\d|25[0-4]))|(?:(?:[a-z\u00a1-\uffff0-9]-*)*[a-z\u00a1-\uffff0-9]+)(?:\.(?:[a-z\u00a1-\uffff0-9]-*)*[a-z\u00a1-\uffff0-9]+)*(?:\.(?:[a-z\u00a1-\uffff]{2,}))\.?)(?::\d{2,5})?(?:[/?#]\S*)?$/i,
  });
};

const lowlight = createLowlight(common);

lowlight.register("javascript", javascript);
lowlight.register("typescript", typescript);
lowlight.register("python", python);
lowlight.register("css", css);
lowlight.register("html", xml);
lowlight.register("bash", bash);

const decodeFromHash = (hash: string): string => {
  try {
    if (!hash || hash === "#") return "";
    const base64 = hash.slice(1);
    const compressed = Uint8Array.from(atob(base64), (c) => c.charCodeAt(0));
    const decompressed = pako.inflate(compressed, { to: "string" });

    if (decompressed.length > MAX_CONTENT_SIZE) {
      console.error("Content too large");
      return "";
    }

    return sanitizeHTML(decompressed);
  } catch (err) {
    console.error("Failed to decode hash:", err);
    return "";
  }
};

const encodeToHash = (text: string): string => {
  try {
    if (!text) return "";
    const compressed = pako.deflate(text);
    const base64 = btoa(String.fromCharCode(...compressed));
    return `#${base64}`;
  } catch (err) {
    console.error("Failed to encode hash:", err);
    return "";
  }
};

const updateHash = useDebounceFn(() => {
  if (import.meta.client && editor.value) {
    const html = editor.value.getHTML();
    const hash = encodeToHash(html);
    window.location.hash = hash;

    localStorage.setItem("textarea-content", html);
  }
}, 500);

const setLink = () => {
  if (!editor.value) return;

  const previousUrl = editor.value.getAttributes("link").href;
  const url = window.prompt("Enter URL:", previousUrl || "https://");

  if (url === null) {
    return;
  }

  if (url === "") {
    editor.value.chain().focus().extendMarkRange("link").unsetLink().run();
    return;
  }

  if (!isValidUrl(url)) {
    alert("Invalid URL. Only http:// and https:// URLs are allowed.");
    return;
  }

  editor.value
    .chain()
    .focus()
    .extendMarkRange("link")
    .setLink({ href: url })
    .run();
};

const unsetLink = () => {
  if (!editor.value) return;
  editor.value.chain().focus().unsetLink().run();
};

const addImage = () => {
  if (!editor.value) return;

  const url = window.prompt("Enter image URL:");

  if (url) {
    if (!isValidUrl(url)) {
      alert("Invalid URL. Only http:// and https:// URLs are allowed.");
      return;
    }

    editor.value.chain().focus().setImage({ src: url }).run();
  }
};

const editor = useEditor({
  content: "",
  extensions: [
    StarterKit.configure({
      codeBlock: false,
    }),
    TableKit.configure({
      table: {
        HTMLAttributes: {
          class: "tiptap-table",
        },
      },
    }),
    TableRow.configure({
      HTMLAttributes: {
        class: "tiptap-table-row",
      },
    }),
    TableCell.configure({
      HTMLAttributes: {
        class: "tiptap-table-cell",
      },
    }),
    TableHeader.configure({
      HTMLAttributes: {
        class: "tiptap-table-header",
      },
    }),
    Link.configure({
      openOnClick: false,
    }),
    Image.configure({
      inline: true,
      allowBase64: true,
      HTMLAttributes: {
        class: "rounded-lg max-w-full h-auto",
      },
    }),
    Underline,
    TextAlign.configure({
      types: ["heading", "paragraph"],
    }),
    CodeBlockLowlight.configure({
      lowlight,
    }),
    TaskList,
    TaskItem.configure({
      nested: true,
    }),
    Placeholder.configure({
      placeholder: "Start typing... Try '/' for commands",
    }),
    SlashCommand,
    CustomPasteRules,
    Emoji.configure({
      emojis: gitHubEmojis,
      enableEmoticons: true,
      suggestion,
    }),
    NodeRange.configure({
      key: null,
    }),
    DragHandle.configure({
      render: () => {
        const element = document.createElement("div");

        element.classList.add("custom-drag-handle");

        return element;
      },
    }),
  ],
  onUpdate: ({ editor: editorInstance }) => {
    content.value = editorInstance.getHTML();
    updateHash();
  },
  editorProps: {
    attributes: {
      class: "prose prose-lg dark:prose-invert max-w-none focus:outline-none",
    },
  },
});

onMounted(() => {
  const hash = window.location.hash;
  if (hash && hash !== "#") {
    content.value = decodeFromHash(hash);
  } else {
    const saved = localStorage.getItem("textarea-content");
    if (saved) {
      content.value = sanitizeHTML(saved);
    } else {
      content.value = `<h1>Welcome to Nuxt Textarea</h1><p>A powerful markdown editor built with Nuxt, Tiptap, and Tailwind CSS.</p><h2>Features</h2><ul><li>🗜️ <strong>Compression</strong> – Your content gets compressed with deflate</li><li>🔗 <strong>URL hash</strong> – Share your notes by copying a URL</li><li>💾 <strong>Auto-save</strong> – Changes are automatically saved</li><li>✨ <strong>Rich formatting</strong> – Bold, italic, headings, and more</li><li>📋 <strong>Tables</strong> – Create and edit tables with drag handles</li><li>💻 <strong>Code highlighting</strong> – Beautiful syntax highlighting</li><li>⌨️ <strong>Slash commands</strong> – Type "/" for quick commands</li><li>😊 <strong>Emoji picker</strong> – Type ":" to insert emojis</li></ul><p>Start editing this document or select all and delete to create something new!</p><h3>Try the slash command</h3><p>Type <code>/</code> to see available commands</p><h3>Try some code</h3><pre><code class="language-javascript">function hello() {
  console.log('Hello, world!');
}</code></pre>`;
    }
  }

  if (editor.value) {
    editor.value.commands.setContent(content.value);
  }

  useSEO(content.value);

  isLoading.value = false;
});

watch(content, (newContent) => {
  if (newContent) {
    useSEO(newContent);
  }
});

onBeforeUnmount(() => {
  if (editor.value) {
    editor.value.destroy();
  }
});
</script>
