import { createFileRoute } from "@tanstack/react-router";
import { MesaAbierta } from "@/components/mesa-abierta";

export const Route = createFileRoute("/")({ component: MesaAbierta });
