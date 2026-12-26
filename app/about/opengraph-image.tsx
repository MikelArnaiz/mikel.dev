import { aboutCopy, aboutImageAlt } from "../../constants/site";
import { socialCard, socialCardSize } from "../social-card";

export const alt = aboutImageAlt;
export const size = socialCardSize;
export const contentType = "image/png";

export default function OpenGraphImage() {
  return socialCard(aboutCopy.title, aboutCopy.previewDescription);
}
