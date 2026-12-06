import { defineField, defineType } from "sanity";

export const siteSettings = defineType({
  name: "siteSettings",
  title: "Site Settings",
  type: "document",
  description:
    "Only one of these should exist — it holds the main headline, subheadline, CTA button, and “Who I help?” heading shown on the homepage.",
  fields: [
    defineField({
      name: "heroHeadline",
      hidden: true, // superseded by the ad* fields below
      title: "Headline (H1)",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "heroSubheadline",
      hidden: true, // superseded by the ad* fields below
      title: "Subheadline",
      type: "text",
      rows: 2,
    }),
    defineField({
      name: "ctaLabel",
      hidden: true, // superseded by the ad* fields below
      title: "CTA button text",
      type: "string",
      initialValue: "Book A Call",
    }),
    defineField({
      name: "whoIHelpHeading",
      title: "“Who I help?” heading (H2)",
      type: "string",
      initialValue: "Who I help?",
    }),
    defineField({
      name: "whoIHelpAudience",
      title: "Who I help — audience (white text)",
      description: "e.g. “Early-Stage SaaS & AI Startups”",
      type: "string",
      initialValue: "Early-Stage SaaS & AI Startups",
    }),
    defineField({
      name: "whoIHelpDescription",
      title: "Who I help — description (grey text)",
      description:
        "Continues the sentence after the audience, e.g. “who want to become more credible…”",
      type: "text",
      rows: 3,
      initialValue:
        "who want to become more credible and don\u2019t have 3 months to wait for their new direction & website",
    }),
    defineField({
      name: "adHeadline",
      title: "Headline (H1)",
      type: "string",
      initialValue:
        "Turn your best-performing static ads into motion graphics ads to increase your CTR",
    }),
    defineField({
      name: "adSubheadline",
      title: "Subheadline",
      type: "text",
      rows: 3,
      initialValue:
        "Send us a static ad that\u2019s performing. In 3 days, you get a story-based motion version that shows how your product works, not just what it looks like.",
    }),
    defineField({
      name: "adCtaLabel",
      title: "CTA button text",
      type: "string",
      initialValue: "Send your AD",
    }),
    defineField({
      name: "howItWorks",
      title: "How it works — steps",
      description: "Shown as a numbered list under “Who I help?”.",
      type: "array",
      of: [{ type: "string" }],
      initialValue: [
        "Send your best static ad",
        "We write a short script, add voiceover & animate it.",
        "Get your 10 to 20 sec motion graphics ad within 4 days",
      ],
    }),
  ],
  preview: {
    select: { title: "adHeadline" },
  },
});
