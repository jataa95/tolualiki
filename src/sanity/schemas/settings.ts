import { defineField, defineType } from "sanity";

export const settings = defineType({
  name: "settings",
  title: "Contact & links",
  type: "document",
  fields: [
    defineField({
      name: "email",
      title: "Studio email",
      description: "When filled in, the enquiry form opens an email to this address. When empty, it opens an Instagram DM instead.",
      type: "string",
      validation: (r) => r.email(),
    }),
    defineField({ name: "instagram", title: "Instagram link", type: "url" }),
    defineField({ name: "instagramDm", title: "Instagram DM link", type: "url", description: "Usually https://ig.me/m/ followed by the handle." }),
    defineField({ name: "threads", title: "Threads link", type: "url" }),
    defineField({ name: "wikipedia", title: "Wikipedia link", type: "url" }),
    defineField({ name: "studio", title: "Studio name", type: "string" }),
    defineField({ name: "city", title: "City", type: "string" }),
  ],
  preview: { prepare: () => ({ title: "Contact & links" }) },
});
