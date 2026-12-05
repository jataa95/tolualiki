import { NextStudio } from "next-sanity/studio";
import config from "../../../../sanity.config";

export { metadata, viewport } from "next-sanity/studio";

/** The editing dashboard. Sign in with the account invited to the Sanity project. */
export default function StudioPage() {
  return <NextStudio config={config} />;
}
