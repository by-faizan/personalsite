import type { SchemaTypeDefinition } from "sanity";

import { galleryProject } from "./galleryProject";
import { workProject } from "./workProject";
import { siteSettings } from "./siteSettings";

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [galleryProject, siteSettings, workProject],
};
