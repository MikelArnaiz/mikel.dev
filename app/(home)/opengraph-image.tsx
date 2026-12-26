import { homeCopy, homeImageAlt } from "../../constants/site";
import { socialCard, socialCardSize } from "../social-card";

export const alt = homeImageAlt;
export const size = socialCardSize;
export const contentType = "image/png";

export default function OpenGraphImage() {
  return socialCard(homeCopy.title, homeCopy.previewDescription);
}
