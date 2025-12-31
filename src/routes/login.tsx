import { authClient } from "@/lib/auth-client";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/login")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <button
      onClick={async () => {
        await authClient.signIn.social({
          provider: "github",
          callbackURL: "/dashboard",
        });
      }}
    >
      GitHub Login
    </button>
  );
}
