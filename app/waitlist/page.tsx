import { redirect } from "next/navigation";

// Twigg has closed: this page no longer collects anything.
export default function Page() {
  redirect("/");
}
