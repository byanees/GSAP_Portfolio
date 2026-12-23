import { type MouseEvent, type ReactNode, useEffect, useRef } from "react";

type Props = { open: boolean; onClose: () => void; className: string; label: string; children: ReactNode };

/** The panel the pill opens into. A native dialog: the page behind it is inert,
 *  Escape closes it, and focus goes back to the button that opened it. */
export default function PillDialog({ open, onClose, className, label, children }: Props) {
    const ref = useRef<HTMLDialogElement>(null);

    useEffect(() => {
        const dialog = ref.current;
        if (!dialog) return;
        if (open && !dialog.open) dialog.showModal();
        if (!open && dialog.open) dialog.close();
    }, [open]);

    // The dialog itself is only hit when the press lands outside its content.
    // A link that stays on this site leaves the panel behind.
    const onClick = (e: MouseEvent) => {
        const link = (e.target as Element).closest("a");
        if (e.target === ref.current || (link && link.target !== "_blank")) onClose();
    };

    return (
        <dialog ref={ref} className={`nd2 ${className} dark`} aria-label={label} onClose={onClose} onClick={onClick}>
            {children}
        </dialog>
    );
}
