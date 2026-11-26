import HomeClient from "./HomeClient";
import { DEFAULT_HERO, DEFAULT_WHO_I_HELP, DEFAULT_WORK } from "./shared";
import { getSiteSettings, getWorkProjects } from "../../sanity/lib/data";

// Fetched per request so edits published in Sanity show up immediately.
export const dynamic = "force-dynamic";

export default async function Page() {
  const [settings, projects] = await Promise.all([
    getSiteSettings().catch(() => null),
    getWorkProjects().catch(() => null),
  ]);

  const work = projects?.length
    ? projects.map((p) => ({
        id: p._id,
        title: p.title,
        tag: p.tag ?? "",
        video: p.videoUrl,
        poster: p.posterUrl,
      }))
    : DEFAULT_WORK;

  return (
    <HomeClient
      work={work}
      hero={{
        headline: settings?.adHeadline || DEFAULT_HERO.headline,
        subheadline: settings?.adSubheadline || DEFAULT_HERO.subheadline,
        cta: settings?.adCtaLabel || DEFAULT_HERO.cta,
        steps: settings?.howItWorks?.length
          ? settings.howItWorks
          : DEFAULT_HERO.steps,
      }}
      whoIHelp={{
        heading: settings?.whoIHelpHeading || DEFAULT_WHO_I_HELP.heading,
        audience: settings?.whoIHelpAudience || DEFAULT_WHO_I_HELP.audience,
        description:
          settings?.whoIHelpDescription || DEFAULT_WHO_I_HELP.description,
      }}
    />
  );
}
