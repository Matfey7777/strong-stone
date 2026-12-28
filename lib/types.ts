import type { content } from "./content";
export type SiteContent = (typeof content)[keyof typeof content];
