import { useCallback } from "react";

export function useToast() {
  const toast = useCallback(({ title = "", description = "" }) => {
    // Minimal fallback toast: uses window.alert so it works without external libs
    try {
      // If a more sophisticated toast system exists in the app, replace this
      window.alert(title + (description ? "\n" + description : ""));
    } catch (e) {
      // no-op
    }
  }, []);

  return { toast };
}

export default useToast;
