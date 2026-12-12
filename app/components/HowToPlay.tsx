"use client";

import { useRef } from "react";

import styles from "./HowToPlay.module.css";

export default function HowToPlay() {
    const trigger = useRef<HTMLButtonElement>(null);
    const dialog = useRef<HTMLDialogElement>(null);
    const closeButton = useRef<HTMLButtonElement>(null);

    return (
        <>
            <button
                ref={trigger}
                className={styles.trigger}
                type="button"
                aria-haspopup="dialog"
                onClick={() => {
                    dialog.current?.showModal();
                    closeButton.current?.focus({ preventScroll: true });
                }}
            >
                <span className={styles.icon} aria-hidden="true">?</span>
                <span>How to Play</span>
            </button>
            <dialog
                ref={dialog}
                className={styles.dialog}
                aria-labelledby="how-to-play-title"
                onClose={() => trigger.current?.focus({ preventScroll: true })}
                onKeyDown={(event) => {
                    if (event.key === "Tab") {
                        // The close button is the guide's only interactive control.
                        event.preventDefault();
                        closeButton.current?.focus({ preventScroll: true });
                    }
                }}
            >
                <h2 id="how-to-play-title">How to Play</h2>
                <ol className={styles.steps}>
                    <li>
                        <h3>01 — Read</h3>
                        <p>Discover tonight&apos;s fictional incident.</p>
                    </li>
                    <li>
                        <h3>02 — Write</h3>
                        <p>Turn your idea into an AI-assisted warning.</p>
                    </li>
                    <li>
                        <h3>03 — Vote</h3>
                        <p>Make your favorite warnings canon.</p>
                    </li>
                </ol>
                <p className={styles.footer}>A new incident every day.</p>
                <form method="dialog">
                    <button ref={closeButton} className={styles.close} type="submit">GOT IT</button>
                </form>
            </dialog>
        </>
    );
}
