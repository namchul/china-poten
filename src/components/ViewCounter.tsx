"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

/**
 * 상세 페이지를 열 때 조회수를 1회 올린다.
 * 같은 브라우저 세션에서는 sessionStorage로 중복 집계를 막는다.
 */
export default function ViewCounter({ postId }: { postId: string }) {
  const router = useRouter();

  useEffect(() => {
    const key = `cp_viewed_${postId}`;
    try {
      if (window.sessionStorage.getItem(key)) return;
      window.sessionStorage.setItem(key, "1");
    } catch {
      return;
    }

    let active = true;
    fetch(`/api/posts/${postId}/view`, { method: "POST" })
      .then((response) => (response.ok ? response.json() : null))
      .then(() => {
        if (active) router.refresh();
      })
      .catch(() => {
        /* 조회수 집계 실패는 사용자에게 알리지 않는다 */
      });

    return () => {
      active = false;
    };
  }, [postId, router]);

  return null;
}
