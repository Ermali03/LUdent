import { defineConfig } from "sanity"
import { structureTool } from "sanity/structure"

import {
  sanityDataset,
  sanityProjectId,
  sanityStudioPath,
} from "./lib/sanity/env"
import { schemaTypes } from "./sanity/schemaTypes"

export default defineConfig({
  name: "default",
  title: "LUDent Sanity Studio",
  projectId: sanityProjectId || "missing-project-id",
  dataset: sanityDataset || "production",
  basePath: sanityStudioPath,
  plugins: [structureTool()],
  schema: {
    types: schemaTypes,
  },
})
