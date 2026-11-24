"use client";

import { createContext } from "react";

// Description arrival should update readers without replacing the graph nodes
// that drive layout, focus and other structural state.
export const GraphDescriptionsContext = createContext<ReadonlyMap<string, string> | null>(null);
