import { PHASE_PRODUCTION_BUILD } from "next/constants.js";
import { loadCaseCollection } from "./lib/work/loader.mts";

/** @type {import('next').NextConfig} */
const nextConfig = {};

export default async function config(phase) {
  if (phase === PHASE_PRODUCTION_BUILD) {
    await loadCaseCollection();
  }

  return nextConfig;
}
