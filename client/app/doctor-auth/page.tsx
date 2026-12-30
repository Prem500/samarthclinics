import { redirect } from "next/navigation";

export default function DoctorAuthRedirect() {
  redirect("/login");
}
