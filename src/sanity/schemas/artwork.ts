import { defineField, defineType } from "sanity";

export const artwork = defineType({
  name: "artwork",
  title: "Artwork",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Title", type: "string", validation: (r) => r.required() }),
    defineField({
      name: "slug",
      title: "Web address",
      description: "Used in the link to this painting's page. Click Generate after typing the title.",
      type: "slug",
      options: { source: "title", maxLength: 80 },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "image",
      title: "Photo of the painting",
      description: "A straight-on photo, at least 1400px wide. Crop out the wall around it.",
      type: "image",
      options: { hotspot: true },
      fields: [
        defineField({
          name: "alt",
          title: "Describe the painting",
          description: "One sentence for people who can't see the image, and for Google.",
          type: "string",
        }),
      ],
      validation: (r) => r.required(),
    }),
    defineField({ name: "year", title: "Year", type: "number", validation: (r) => r.required().min(1990).max(2100) }),
    defineField({
      name: "theme",
      title: "Collection",
      description: "Used for the filter buttons above the gallery.",
      type: "string",
      options: { list: ["Portraits", "Scenes", "Summer Memoirs"], layout: "radio" },
      initialValue: "Portraits",
    }),
    defineField({ name: "medium", title: "Medium", type: "string", placeholder: "Acrylic on canvas" }),
    defineField({ name: "size", title: "Size", type: "string", placeholder: "4 × 4 ft" }),
    defineField({
      name: "note",
      title: "Status",
      description: "Optional, e.g. “Commission · Private collection”. Leave empty if the work is available.",
      type: "string",
    }),
    defineField({
      name: "story",
      title: "The story",
      description: "Each box is one paragraph. The first paragraph is also shown in the gallery preview.",
      type: "array",
      of: [{ type: "text", rows: 4 }],
    }),
    defineField({
      name: "accent",
      title: "Background colour (optional)",
      description: "The colour around the painting on its page, as a hex code like #C9191E. Leave empty to pick it from the photo automatically.",
      type: "string",
      validation: (r) => r.regex(/^#[0-9a-fA-F]{6}$/, { name: "hex colour" }),
    }),
    defineField({ name: "textColor", title: "Text colour (optional)", type: "string", hidden: true }),
  ],
  orderings: [{ title: "Newest first", name: "yearDesc", by: [{ field: "year", direction: "desc" }] }],
  preview: { select: { title: "title", year: "year", media: "image" }, prepare: ({ title, year, media }) => ({ title, subtitle: year ? String(year) : "", media }) },
});
