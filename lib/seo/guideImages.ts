import { topicPreviewImage } from "./previewImage";

/** Light, topic-matched preview image for English travel guides (OG/Twitter only). */
export function englishGuideImage(slug: string, title = ""): string {
 return topicPreviewImage(slug, title);
}
