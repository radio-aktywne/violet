export const constants = {
  headers: {
    request: ["if-modified-since", "if-none-match", "if-range", "range"],
    response: [
      "accept-ranges",
      "cache-control",
      "content-length",
      "content-range",
      "content-type",
      "etag",
      "last-modified",
    ],
  },
} as const;
