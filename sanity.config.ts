"use client";

import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { schemaTypes, singletons } from "./src/sanity/schemas";
import { projectId, dataset } from "./src/sanity/env";

/** The editing dashboard, served at /studio. */
export default defineConfig({
  name: "tolualiki",
  title: "Tolu Aliki",
  basePath: "/studio",
  projectId: projectId || "missing",
  dataset,
  schema: {
    types: schemaTypes,
    // Homepage and Contact are single pages: hide them from "create new".
    templates: (all) => all.filter((t) => !singletons.includes(t.schemaType)),
  },
  document: {
    actions: (prev, ctx) => (singletons.includes(ctx.schemaType) ? prev.filter((a) => !["duplicate", "delete", "unpublish"].includes(a.action ?? "")) : prev),
  },
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title("Website")
          .items([
            S.listItem().title("Homepage").id("homepage").child(S.document().schemaType("homepage").documentId("homepage")),
            S.documentTypeListItem("artwork").title("Artworks"),
            S.divider(),
            S.listItem().title("Contact & links").id("settings").child(S.document().schemaType("settings").documentId("settings")),
          ]),
    }),
  ],
});
