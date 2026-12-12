import { useEffect, useState } from 'react';

/**
 * Returns the id of the section the reader is currently looking at.
 *
 * A section counts as "current" once its top edge has scrolled above a line
 * a third of the way down the window. When several have, the last one wins.
 * At the very bottom of the page the last section is always current, even if
 * it is too short to ever reach that line.
 *
 * @param {string[]} ids element ids, in the order they appear on the page
 */
export default function useScrollSpy(ids) {
    const [current, setCurrent] = useState(ids[0]);
    // Re-subscribe only when the list of ids really changes, not on every render.
    const key = ids.join('|');

    useEffect(() => {
        const sectionIds = key.split('|');
        let frame = 0;

        const update = () => {
            frame = 0;
            const line = window.innerHeight / 3;
            const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
            let next = sectionIds[0];
            for (const id of sectionIds) {
                const element = document.getElementById(id);
                if (element && element.getBoundingClientRect().top <= line) next = id;
            }
            if (atBottom) next = sectionIds[sectionIds.length - 1];
            setCurrent(next);
        };

        // Scroll events fire faster than frames; do the work once per frame.
        const schedule = () => {
            if (!frame) frame = requestAnimationFrame(update);
        };

        update();
        window.addEventListener('scroll', schedule, { passive: true });
        window.addEventListener('resize', schedule);
        return () => {
            window.removeEventListener('scroll', schedule);
            window.removeEventListener('resize', schedule);
            if (frame) cancelAnimationFrame(frame);
        };
    }, [key]);

    return current;
}
