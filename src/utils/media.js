import { getApiOrigin } from "../services/api";

const PLACEHOLDER = "https://placehold.co/1200x900/eaf4ec/239b56?text=MyFarm";

export function resolveImageUrl(image) {
  if (!image || typeof image !== "string") {
    return PLACEHOLDER;
  }

  if (
    image.startsWith("http://") ||
    image.startsWith("https://") ||
    image.startsWith("data:") ||
    image.startsWith("blob:")
  ) {
    return image;
  }

  const origin = getApiOrigin();
  const cleanPath = image.startsWith("/") ? image : `/${image}`;
  return `${origin}${cleanPath}`;
}
