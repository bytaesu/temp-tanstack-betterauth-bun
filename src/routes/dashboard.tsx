import { authClient } from "@/lib/auth-client";
import { authMiddleware } from "@/lib/auth-middleware";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/dashboard")({
  component: RouteComponent,
  server: {
    middleware: [authMiddleware],
  },
});

function RouteComponent() {
  const { data, error, isPending } = authClient.useSession();

  if (isPending) {
    return <div>pending</div>;
  }

  if (error) {
    return <div>error</div>;
  }

  return (
    <div>
      <h1 className="text-2xl font-medium">Current Session</h1>
      <pre className="text-xs">{JSON.stringify(data, null, 2)}</pre>
    </div>
  );
}
