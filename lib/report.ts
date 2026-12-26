/** What a reader's passage report holds, shared by the form and `app/api/report/route.ts`. */
export interface PassageReportData {
  /** The page's address, e.g. "/arc/07/ch001". */
  page: string;
  title: string;
  /** SHA-256 of the published file the reader was looking at. */
  version: string;
  /** The paragraph's id on the page, when the passage was selected there. */
  paragraph?: string;
  passage: string;
  note: string;
}

export const REPORT_FIELD_MAX = 4000;
