import { useState, useEffect } from "react";

export const useOnlineStatus = (): boolean => {
  // Initialize state with the current status
  const [isOnline, setIsOnline] = useState<boolean>(navigator.onLine);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    // Add listeners for network changes
    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    // Clean up listeners on unmount to prevent memory leaks
    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  return isOnline;
};
