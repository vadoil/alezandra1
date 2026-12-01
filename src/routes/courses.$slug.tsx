import { createFileRoute, notFound, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/courses/$slug")({
  beforeLoad: ({ params }) => {
    if (!["healthy-back", "yoga-from-scratch", "anti-stress"].includes(params.slug)) throw notFound();
    throw redirect({ to: "/courses", replace: true });
  },
});
