"use client";

import { useState } from "react";
import RivetSignup, { type RivetView } from "@/components/rivet/RivetSignup";
import { RIVET_MODAL_CSS, RIVET_THEME_CSS } from "@/components/rivet/rivetTheme";

/**
 * The shared subscribe form: the Rivet fan signup widget (managed in the Rivet
 * dashboard), restyled to the original form. Rendered both inside
 * SubscribeModal (home page) and inline at the bottom of content pages via
 * SubscribeSection; only the host chrome differs.
 *
 * `idPrefix` tells the two hosts apart (the modal left-aligns its fine print).
 */
export const RIVET_SIGNUP_WIDGET_ID = "0d2f444b-a98a-4535-a9a3-27eda0bc1f90";

export default function SubscribeForm({
  idPrefix,
  description = "Be the first to know about new music, tour dates, and more.",
  autoFocusFirst = false,
}: {
  idPrefix: string;
  description?: string;
  autoFocusFirst?: boolean;
}) {
  const [view, setView] = useState<RivetView>("loading");
  const inModal = idPrefix === "modal";

  return (
    <>
      {view !== "success" && (
        <p className="mt-2 text-center text-xs text-[#FAFAFA]/50">{description}</p>
      )}
      <div className="mt-6 text-left">
        <RivetSignup
          widgetId={RIVET_SIGNUP_WIDGET_ID}
          theme={inModal ? RIVET_THEME_CSS + RIVET_MODAL_CSS : RIVET_THEME_CSS}
          labels="sr-only"
          header="hidden"
          placeholders={{
            first_name: "First Name",
            last_name: "Last Name",
            email: "Email",
            phone: "555-555-5555",
            zip: "Zip Code",
            country: "Country",
          }}
          requiredMark="*"
          autoFocus={autoFocusFirst}
          onViewChange={setView}
          loadingClassName="min-h-[400px]"
          fallbackClassName="text-center text-sm text-[#FAFAFA]/70 py-6"
        />
      </div>
    </>
  );
}
