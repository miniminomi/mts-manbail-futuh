"use client";

import { NextStudio } from "next-sanity/studio";
import config from "../../../../sanity.config";

export function StudioView() {
  return <NextStudio config={config} />;
}
