import { invite } from "@/config/invite";
import { InviteShell } from "@/components/InviteShell";

export default function HomePage() {
  return <InviteShell config={invite} />;
}
