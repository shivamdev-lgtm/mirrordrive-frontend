import { useQuery } from "@tanstack/react-query";
import { fetchEventSource } from "@microsoft/fetch-event-source";
import { TorrentInfo } from "@/models/TorrentInfo";
import { useAuth0Token } from "@/hooks/useAuth0Token";
import { isMagnet } from "@/lib/utils";

async function fetchMagnetInfo(
  magnet: string,
  tokenFn: () => Promise<string>,
  signal: AbortSignal
): Promise<TorrentInfo> {
  const url = new URL(`${import.meta.env.VITE_BASE_URL}/api/torrent/`);
  url.searchParams.set("url", magnet);

  const token = await tokenFn();

  return new Promise<TorrentInfo>((resolve, reject) => {
    fetchEventSource(url.toString(), {
      method: "GET",
      headers: {
        Accept: "text/event-stream",
        Authorization: `Bearer ${token}`,
      },
      signal,

      async onopen(res) {
        const isSSE = res.headers
          .get("content-type")
          ?.includes("text/event-stream");
        if (res.ok && isSSE) return;
        if (res.status >= 400 && res.status < 500 && res.status !== 429) {
          reject(new Error(`SSE failed: ${res.status} ${res.statusText}`));
        }
      },

      onmessage(ev) {
        try {
          if (ev.event === "metadata") {
            const parsed = JSON.parse(ev.data);
            resolve(new TorrentInfo(parsed));
          } else if (ev.event === "error") {
            reject(new Error(ev.data));
          }
        } catch (err) {
          reject(err);
        }
      },

      onerror(err) {
        reject(err);
      },
    });
  });
}

export function useGetMagnetInfoQuery(magnet?: string) {
  const getToken = useAuth0Token();

  return useQuery({
    queryKey: ["magnet-info", magnet],
    queryFn: ({ signal }) => {
      if (!magnet) throw new Error("No magnet link provided");
      return fetchMagnetInfo(magnet, getToken, signal);
    },
    enabled: !!magnet && isMagnet(magnet),
  });
}
