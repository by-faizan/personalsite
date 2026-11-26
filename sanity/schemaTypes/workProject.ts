import { defineField, defineType } from "sanity";

export const workProject = defineType({
  name: "workProject",
  title: "Work (video)",
  type: "document",
  fields: [
    defineField({
      name: "order",
      title: "Order",
      type: "number",
      description: "Lower numbers show first",
      initialValue: 0,
    }),
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      description: "e.g. “Gamma AI: Presentation Tool”",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "tag",
      title: "Tag",
      type: "string",
      initialValue: "Self-initiated project",
    }),
    defineField({
      name: "video",
      title: "Video (MP4)",
      type: "file",
      description:
        "Export H.264 MP4, 1280×720, AAC audio, ~1.5–2 Mbps (keeps it small and instant). Plays with sound when tapped.",
      options: { accept: "video/mp4" },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "poster",
      title: "Cover image",
      type: "image",
      description:
        "Shown instantly before the video plays — use a good still frame (16:9).",
    }),
  ],
  orderings: [
    {
      title: "Order",
      name: "order",
      by: [{ field: "order", direction: "asc" }],
    },
  ],
  preview: { select: { title: "title", subtitle: "tag", media: "poster" } },
});
