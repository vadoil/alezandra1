import { createFileRoute } from "@tanstack/react-router";
import { BodyFrame, courseHead } from "@/components/BodyFrame";

export const Route = createFileRoute("/courses/")({
  head: courseHead,
  component: () => <BodyFrame full />,
});
