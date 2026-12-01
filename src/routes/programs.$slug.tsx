import { createFileRoute, notFound, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/programs/$slug")({
  beforeLoad: ({ params }) => {
    if (!["vip-architect", "body-frame", "spine-reset"].includes(params.slug)) throw notFound();
    throw redirect({ to: "/courses", replace: true });
  },
});
