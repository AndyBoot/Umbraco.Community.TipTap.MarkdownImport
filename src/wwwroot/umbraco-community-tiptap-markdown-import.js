const o = [
  {
    type: "icons",
    alias: "Umbraco.Community.TipTap.MarkdownImport.Icons",
    name: "Umbraco Community TipTap Markdown Import Icons",
    js: () => import("./icons-dictionary-CJANbJu_.js")
  },
  {
    type: "modal",
    alias: "Umbraco.Community.TipTap.MarkdownImport.Modal",
    name: "Umbraco Community TipTap Markdown Import Modal",
    element: () => import("./markdown-import-modal.element-CjStIJTg.js")
  },
  {
    type: "tiptapExtension",
    alias: "Umbraco.Community.TipTap.MarkdownImport.Extension",
    name: "Umbraco Community TipTap Markdown Import Extension",
    api: () => import("./markdown-import.tiptap-api-qvv1MpBf.js"),
    meta: {
      icon: "umbraco-community-tiptap-markdown-import-logo",
      label: "Markdown Import",
      group: "misc",
      description: "Enables Markdown import for the TipTap rich text editor."
    }
  },
  {
    type: "tiptapToolbarExtension",
    kind: "button",
    alias: "Umbraco.Community.TipTap.MarkdownImport.Toolbar",
    name: "Umbraco Community TipTap Markdown Import Toolbar",
    api: () => import("./markdown-import-toolbar-api-BWOJ5P_h.js"),
    forExtensions: ["Umbraco.Community.TipTap.MarkdownImport.Extension"],
    meta: {
      alias: "umbracoCommunityTipTapMarkdownImport",
      icon: "umbraco-community-tiptap-markdown-import-logo",
      label: "Paste Markdown"
    }
  }
];
export {
  o as manifests
};
//# sourceMappingURL=umbraco-community-tiptap-markdown-import.js.map
