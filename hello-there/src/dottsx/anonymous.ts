import { useEffect } from "react";

export function anonymousCall() {
    useEffect(() => {
        function handler(e: any) {
            if (e.type === "auxclick" && e.button !== 1) return;
            const a = e.target.closest?.("a[href]");
            if (!a) return;
            const payload = JSON.stringify({
                url: a.href,
                page: window.location.pathname,
            });
            navigator.sendBeacon("/api/click", new Blob([payload], { type: "application/json" }));
        }
        document.addEventListener("click", handler, true);
        document.addEventListener("auxclick", handler, true);
        return () => {
            document.removeEventListener("click", handler, true);
            document.removeEventListener("auxclick", handler, true);
        };
    }, []);
}
