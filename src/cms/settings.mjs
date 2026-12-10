import { t } from "@util/translate";
import { buttons, style } from "./common.mjs";

export const settings = {
  name: "config",
  identifier_field: "name",
  label: t("settings"),
  extension: "mdx",
  format: "frontmatter",
  icon: "settings",
  editor: {
    preview: false,
    frame: false,
  },
  files: [
    {
      name: "about",
      label: t("about"),
      file: "src/content/config/about.mdx",

      fields: [
        { name: "sitename", label: t("site_name"), widget: "string" },
        { name: "intro", label: t("intro"), widget: "markdown" },
        { name: "footer_text", label: t("footer_text"), widget: "markdown" },

        {
          name: "newsletter_text",
          label: t("newsletter_text"),
          widget: "markdown",
          required: false,
        },
        {
          name: "team",
          label: t("team"),
          widget: "list",
          collapsed: true,
          fields: [
            { name: "name", label: t("name"), widget: "string" },
            { name: "position", label: t("position"), widget: "string" },
            { name: "thumbnail", label: t("photo"), widget: "image" },
          ],
        },
      ],
    },

    {
      name: "style",
      label: t("style"),
      file: "src/content/config/style.mdx",

      fields: [
        {
          name: "surface",
          label: t("surfaces"),
          label_singular: t("surface"),
          widget: "list",
          collapsed: true,
          summary: "{{fields.name}} | {{fields.class}}",
          fields: [
            { name: "name", label: t("name"), widget: "string" },
            { name: "class", label: t("class"), widget: "string" },
          ],
          required: false,
        },
        {
          name: "icons",
          label: t("icons"),
          label_singular: t("icon"),
          widget: "list",
          collapsed: true,
          summary: "{{fields.label}} | {{fields.href}}",
          fields: [
            { name: "name", label: t("name"), widget: "string" },
            {
              name: "icon",
              label: t("icon"),
              widget: "image",
              media_folder: "/src/icons",
              pattern: [
                "[^\\s]+(.*?)\\.(svg|SVG)$",
                "please upload a valid SVG icon",
              ],
            },
          ],
          required: false,
        },
      ],
    },
  ],
};
