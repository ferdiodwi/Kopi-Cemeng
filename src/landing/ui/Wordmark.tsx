"use client";
import { copyFields } from "../lib/copy-fields";
import { useLandingContent } from "../lib/content";
export function Wordmark() {
    const { copy: pageCopy, copySlot } = useLandingContent();
    return <span className="wordmark" {...copySlot(copyFields.text_kopi)}>{pageCopy.text_kopi}<em {...copySlot(copyFields.text_cemeng)}>{pageCopy.text_cemeng}</em></span>;
}
