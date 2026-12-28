import { QueryClient } from "@tanstack/react-query";

// No global defaults: options are set per hook.
export const queryClient = new QueryClient();
