import { redirect } from "next/navigation";

// The navbar's "Get Started" button points here — send it to sign-up.
export default function GetStartedPage() {
  redirect("/sign-up");
}
