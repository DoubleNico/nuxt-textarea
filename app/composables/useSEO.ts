export const useSEO = (content: string) => {
  const extractTitle = (html: string): string => {
    const match = html.match(/<h1[^>]*>(.+?)<\/h1>/);
    if (match?.[1]) {
      const title = match[1].replace(/<[^>]*>/g, "");
      return title;
    }
    return "Nuxt Textarea";
  };

  const extractDescription = (html: string): string => {
    const text = html.replace(/<[^>]*>/g, " ");

    const cleaned = text.replace(/\s+/g, " ").trim();

    return cleaned.length > 160
      ? cleaned.substring(0, 157) + "..."
      : cleaned ||
          "A powerful markdown editor built with Nuxt, Tiptap, and Tailwind CSS. Create, edit, and share beautiful documents with ease.";
  };

  const title = extractTitle(content);
  const description = extractDescription(content);

  useHead({
    title,
    meta: [
      { name: "description", content: description },
      {
        name: "keywords",
        content:
          "markdown, textarea, editor, tiptap, nuxt, vue, rich text editor",
      },

      { property: "og:type", content: "website" },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:site_name", content: "Nuxt Textarea" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },

      { name: "robots", content: "index, follow" },
      { name: "googlebot", content: "index, follow" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "theme-color", content: "#ffffff" },
    ],
    link: [{ rel: "icon", type: "image/x-icon", href: "/favicon.ico" }],
    htmlAttrs: {
      lang: "en",
    },
  });

  return {
    title,
    description,
  };
};
