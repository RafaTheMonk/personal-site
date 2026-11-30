import { ogImage, ogSize } from "@/lib/og";

export const alt = "Rafael Brito, software engineering with AI, full stack and infrastructure";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return ogImage("en");
}
