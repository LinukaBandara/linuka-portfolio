import { createFileRoute } from "@tanstack/react-router";
import { EditorialPortfolio } from "@/sections/editorial-portfolio";

export const Route = createFileRoute("/")({ component: EditorialPortfolio });
