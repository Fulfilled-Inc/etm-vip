interface GtagParams {
  page_path?: string;
  [key: string]: string | number | undefined;
}

interface Window {
  gtag?: (
    command: "config" | "event" | "js",
    targetId: string | Date,
    params?: GtagParams
  ) => void;
  dataLayer?: unknown[];
}
