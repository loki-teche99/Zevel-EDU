import { redirect } from "next/navigation";

/** Friendly deep link for the Academic Management module. */
export default function AcademicManagementPage() {
  redirect("/platform#academic");
}
