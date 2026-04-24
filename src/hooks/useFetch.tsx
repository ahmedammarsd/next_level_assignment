import { useState, useEffect } from "react";
import { type FetchState } from "../types";
import { useOnlineStatus } from "./useOnlineStatus";
import { getHttpError } from "../utils/getHttpError";

function useFetch<T>(url: string) {
  const [state, setState] = useState<FetchState<T>>({
    data: null,
    status: "init",
    error: null,
  });
  const isOnline = useOnlineStatus();

  useEffect(() => {
    const fetchData = async () => {
      console.log("======== Start Fetch");
      if (!url) return;

      if (!isOnline) {
        setState({
          data: null,
          status: "error",
          error: { title: "No Internet", message: "Check your internet" },
        });
        return;
      }
      setState({ data: null, status: "loading", error: null });

      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 30000);

      const options = {
        signal: controller.signal,
      };

      try {
        const response = await fetch(url, options);

        if (!response.ok) {
          throw { status: response.status as number };
        }

        const result = await response.json();
        setState({ data: result, status: "success", error: null });
      } catch (err: unknown) {
        console.log(err);

        const error = getHttpError(err);
        setState({
          data: null,
          status: "error",
          error: error,
          retryFunction: fetchData,
        });
      } finally {
        clearTimeout(timeout);
      }
    };
    fetchData();
  }, [url, isOnline]);

  return state;
}

export default useFetch;
