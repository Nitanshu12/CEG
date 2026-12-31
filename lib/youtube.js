// The YouTube video ID from a youtu.be or youtube.com link, or null.
function youtubeId(url) {
  try {
    const link = new URL(url);
    if (link.hostname === "youtu.be") return link.pathname.slice(1) || null;
    if (link.hostname.endsWith("youtube.com")) return link.searchParams.get("v") || link.pathname.split("/").filter(Boolean).pop() || null;
  } catch {}
  return null;
}

/** The address of a video's own thumbnail on YouTube, or null. */
export function youtubeThumbnail(url) {
  const id = youtubeId(url);
  return id && `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`;
}
