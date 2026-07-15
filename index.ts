import definePlugin from "@utils/types";

export default definePlugin({
    name: "StaticServerIcons",
    description: "Replaces animated server icons with static ones.",
    authors: [{ name: "Ferstak", id: 505777241268027434n}],
    repo: "https://github.com/Ferstak/vc-staticServerIcons",

    start() {
        console.log("[StaticServerIcons] START");

        const replace = () => {
            const icons = document.querySelectorAll<HTMLImageElement>('img[src*="/icons/"]');
            let count = 0;
            icons.forEach(img => {
                const src = img.src;
                if (!src.includes("/a_") && !src.includes("animated=true")) return;
                try {
                    const url = new URL(src);
                    url.searchParams.delete("animated");
                    const parts = url.pathname.split("/");
                    const fname = parts[parts.length - 1];
                    if (fname.startsWith("a_")) {
                        parts[parts.length - 1] = fname.substring(2);
                        url.pathname = parts.join("/");
                    }
                    const newSrc = url.toString();
                    if (img.src !== newSrc) {
                        img.src = newSrc;
                        count++;
                        console.log(`[StaticServerIcons] ${src} → ${newSrc}`);
                    }
                } catch (e) {
                    console.error("[StaticServerIcons] Error:", e);
                }
            });
            if (count) console.log(`[StaticServerIcons] Replaced ${count} icons`);
        };

        const tryRun = () => {
            if (document.querySelector('img[src*="/icons/"]')) {
                replace();
            } else {
                requestAnimationFrame(tryRun);
            }
        };
        requestAnimationFrame(tryRun);

        const observer = new MutationObserver(() => replace());
        observer.observe(document.body, {
            childList: true,
            subtree: true,
            attributes: true,
            attributeFilter: ["src"],
        });

        const interval = setInterval(replace, 10000);

        (this as any).observer = observer;
        (this as any).interval = interval;
    },

    stop() {
        console.log("[StaticServerIcons] STOP");
        const observer = (this as any).observer as MutationObserver;
        const interval = (this as any).interval as number;
        observer?.disconnect();
        clearInterval(interval);
    },
});
