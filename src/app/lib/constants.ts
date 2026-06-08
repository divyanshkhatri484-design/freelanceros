import type { ExpenseCategory } from "./types";

export const EXPENSE_CATEGORIES: { value: ExpenseCategory; label: string }[] = [
  { value: "software", label: "Software & Subscriptions" },
  { value: "hardware", label: "Hardware & Equipment" },
  { value: "office", label: "Office & Supplies" },
  { value: "travel", label: "Travel & Transportation" },
  { value: "food", label: "Food & Meals" },
  { value: "education", label: "Education & Training" },
  { value: "marketing", label: "Marketing & Advertising" },
  { value: "utilities", label: "Utilities & Internet" },
  { value: "healthcare", label: "Healthcare & Insurance" },
  { value: "taxes", label: "Taxes & Legal" },
  { value: "other", label: "Other" },
];
