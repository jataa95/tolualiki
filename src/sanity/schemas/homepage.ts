import { defineArrayMember, defineField, defineType } from "sanity";

const photo = (name: string, title: string, description?: string) =>
  defineField({
    name,
    title,
    description,
    type: "image",
    options: { hotspot: true },
    fields: [defineField({ name: "alt", title: "Describe the photo", type: "string" })],
  });

export const homepage = defineType({
  name: "homepage",
  title: "Homepage",
  type: "document",
  groups: [
    { name: "intro", title: "Intro", default: true },
    { name: "works", title: "Works" },
    { name: "artist", title: "The artist" },
    { name: "studio", title: "Studio" },
    { name: "shows", title: "Exhibitions" },
    { name: "faq", title: "FAQ" },
  ],
  fields: [
    defineField({ name: "heroLede", title: "Intro text", description: "The short paragraph under the name at the top of the site.", type: "text", rows: 3, group: "intro" }),
    defineField({
      name: "marqueeWords",
      title: "Scrolling words",
      description: "The words in the moving band under the intro.",
      type: "array",
      of: [{ type: "string" }],
      options: { layout: "tags" },
      group: "intro",
    }),
    defineField({
      name: "galleryOrder",
      title: "Gallery order",
      description: "Drag to reorder how paintings appear on the site. New artworks not in this list appear at the end.",
      type: "array",
      of: [defineArrayMember({ type: "reference", to: [{ type: "artwork" }] })],
      group: "works",
    }),
    defineField({ name: "featuredWork", title: "Featured commission", description: "The painting shown in the big coloured section.", type: "reference", to: [{ type: "artwork" }], group: "works" }),
    defineField({ name: "featuredQuote", title: "Featured quote", type: "text", rows: 2, group: "works" }),
    defineField({ name: "featuredText", title: "Featured text", type: "text", rows: 4, group: "works" }),
    defineField({ name: "artistLead", title: "Opening line", type: "text", rows: 2, group: "artist" }),
    defineField({ name: "artistBio", title: "Biography", description: "Each box is one paragraph.", type: "array", of: [{ type: "text", rows: 4 }], group: "artist" }),
    { ...photo("artistPhoto", "Artist photo", "Portrait-shaped photos work best."), group: "artist" },
    defineField({ name: "pullQuote", title: "Big quote", description: "Shown large, after the biography.", type: "string", group: "artist" }),
    defineField({ name: "pullQuoteHighlight", title: "Big quote: ending in red", description: "The last words of the quote, shown in red italics.", type: "string", group: "artist" }),
    defineField({ name: "pullQuoteWork", title: "Big quote: from which painting", type: "reference", to: [{ type: "artwork" }], group: "artist" }),
    defineField({
      name: "process",
      title: "Process steps",
      type: "array",
      group: "studio",
      of: [
        defineArrayMember({
          type: "object",
          name: "step",
          fields: [defineField({ name: "title", title: "Title", type: "string" }), defineField({ name: "body", title: "Text", type: "text", rows: 3 })],
        }),
      ],
    }),
    defineField({
      name: "studioPhotos",
      title: "Studio photos",
      description: "The row of photos you can scroll sideways. Drag to reorder.",
      type: "array",
      group: "studio",
      of: [
        defineArrayMember({
          type: "image",
          options: { hotspot: true },
          fields: [defineField({ name: "caption", title: "Caption", type: "string" }), defineField({ name: "alt", title: "Describe the photo", type: "string" })],
        }),
      ],
    }),
    defineField({
      name: "exhibitions",
      title: "Exhibitions",
      type: "array",
      group: "shows",
      of: [
        defineArrayMember({
          type: "object",
          name: "exhibition",
          fields: [
            defineField({ name: "title", title: "Name", type: "string" }),
            defineField({ name: "place", title: "City or venue", type: "string" }),
            defineField({ name: "date", title: "Date", type: "string", placeholder: "June 2026" }),
            defineField({ name: "body", title: "Short description", type: "text", rows: 2 }),
          ],
          preview: { select: { title: "title", subtitle: "date" } },
        }),
      ],
    }),
    { ...photo("exhibitionPhoto", "Exhibition photo"), group: "shows" },
    defineField({
      name: "faqs",
      title: "Questions",
      type: "array",
      group: "faq",
      of: [
        defineArrayMember({
          type: "object",
          name: "faq",
          fields: [defineField({ name: "q", title: "Question", type: "string" }), defineField({ name: "a", title: "Answer", type: "text", rows: 3 })],
          preview: { select: { title: "q" } },
        }),
      ],
    }),
  ],
  preview: { prepare: () => ({ title: "Homepage" }) },
});
