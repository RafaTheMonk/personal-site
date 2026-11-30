import { ogImage, ogSize } from "@/lib/og";

export const alt = "Rafael Brito, engenharia de software com IA, full stack e infraestrutura";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return ogImage("pt");
}
