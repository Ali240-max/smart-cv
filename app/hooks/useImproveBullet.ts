import { useState } from "react";

export function useImproveBullet() {
  const [loadingIndex, setLoadingIndex] = useState<number | null>(null);

  const improve = async (
    bullet: string,
    index: number,
    context?: { role?: string; company?: string }
  ): Promise<string | null> => {
    if (!bullet.trim()) return null;
    setLoadingIndex(index);
    try {
      const res = await fetch("/api/improve-bullet", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          bullet,
          role: context?.role ?? "",
          company: context?.company ?? "",
        }),
      });
      const data = await res.json();
      if (data.error) throw new Error(data.error);
      return data.improved as string;
    } catch (err) {
      console.error(err);
      return null;
    } finally {
      setLoadingIndex(null);
    }
  };

  return { improve, loadingIndex };
}
