"use client";

import type { ErrorInput, ErrorMetadataUtilityInput } from "./types";

import { GlobalErrorView } from "./global-error.view";
import "./styles.css";

function getDescription({}: ErrorMetadataUtilityInput = {}) {
  return "Website public app 🌐";
}

function getTitle({}: ErrorMetadataUtilityInput = {}) {
  return "Błąd • Radio Aktywne";
}

export default function GlobalError({ reset }: ErrorInput) {
  return (
    <html lang="pl">
      <head>
        <title>{getTitle()}</title>
        <meta content={getDescription()} name="description" />
      </head>
      <body>
        <GlobalErrorView reset={reset} />
      </body>
    </html>
  );
}
