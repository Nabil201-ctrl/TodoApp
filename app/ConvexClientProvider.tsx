"use client";

import { ConvexProvider, ConvexReactClient } from "convex/react";
import React from "react";

// Get the Convex URL from the environment variables (set during init)
const convex = new ConvexReactClient(process.env.NEXT_PUBLIC_CONVEX_URL!);

export function ConvexClientProvider({
    children,
}: {
    children: React.ReactNode;
}) {
    return <ConvexProvider client={convex}>{children}</ConvexProvider>;
}