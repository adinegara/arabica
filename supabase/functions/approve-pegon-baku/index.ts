import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
import { z } from "npm:zod@3";

type ReviewState = "approved" | "rejected" | "notfound" | "invalid" | "error";
type ReviewedWord = { latin: string; arabic: string };

const DEFAULT_APP_URL = "https://id-preview--59461a3e-aa84-473f-accc-e53d155b0f8e.lovable.app";
const ReviewQuerySchema = z.object({
  id: z.string().uuid(),
  action: z.enum(["approve", "reject"]),
});

function getAppOrigin(): string {
  const configuredUrl = Deno.env.get("APP_URL") ?? DEFAULT_APP_URL;

  try {
    const url = new URL(configuredUrl);
    if (url.protocol === "https:" && !url.username && !url.password) {
      return url.origin;
    }
  } catch {
    // Use the known preview origin if APP_URL is missing or malformed.
  }

  return new URL(DEFAULT_APP_URL).origin;
}

function redirectToReviewStatus(state: ReviewState, word?: ReviewedWord): Response {
  const destination = new URL("/review-status", getAppOrigin());
  destination.searchParams.set("state", state);
  if (word) {
    destination.searchParams.set("latin", word.latin);
    destination.searchParams.set("arabic", word.arabic);
  }

  return new Response(null, {
    status: 303,
    headers: {
      Location: destination.toString(),
      "Cache-Control": "no-store",
      "Referrer-Policy": "no-referrer",
    },
  });
}

serve(async (req) => {
  if (req.method !== "GET") {
    return new Response("Method not allowed", {
      status: 405,
      headers: { Allow: "GET", "Cache-Control": "no-store" },
    });
  }

  const url = new URL(req.url);
  const parsedQuery = ReviewQuerySchema.safeParse({
    id: url.searchParams.get("id"),
    action: url.searchParams.get("action"),
  });

  if (!parsedQuery.success) {
    return redirectToReviewStatus("invalid");
  }

  const { id, action } = parsedQuery.data;

  try {
    const supabaseUrl = Deno.env.get("SUPABASE_URL");
    const supabaseKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
    if (!supabaseUrl || !supabaseKey) {
      throw new Error("Required backend configuration is missing");
    }

    const supabase = createClient(supabaseUrl, supabaseKey);

    // .select() returns the affected row, so we can show the word and detect
    // links for submissions that no longer exist (e.g. already rejected).
    if (action === "approve") {
      const { data, error } = await supabase
        .from("pegon_baku")
        .update({ status: "approved" })
        .eq("id", id)
        .select("latin, arabic")
        .maybeSingle();

      if (error) throw error;
      if (!data) return redirectToReviewStatus("notfound");
      return redirectToReviewStatus("approved", data);
    }

    const { data, error } = await supabase
      .from("pegon_baku")
      .delete()
      .eq("id", id)
      .select("latin, arabic")
      .maybeSingle();

    if (error) throw error;
    if (!data) return redirectToReviewStatus("notfound");
    return redirectToReviewStatus("rejected", data);
  } catch (error) {
    console.error("Approve error:", error);
    return redirectToReviewStatus("error");
  }
});
