import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";

// Returns a one-time signed URL so the browser uploads straight to storage,
// never through a Vercel function (which has small body limits).
export async function POST(request: Request) {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return NextResponse.json({ error: "Not signed in" }, { status: 401 });

    const { filename } = await request.json();
    const safe = String(filename ?? "audio").replace(/[^a-zA-Z0-9._-]/g, "_").slice(-80);
    const path = `${user.id}/${crypto.randomUUID()}-${safe}`;

    const admin = createAdminClient();
    const { data, error } = await admin.storage.from("audio").createSignedUploadUrl(path);
    if (error) {
      return NextResponse.json({ error: `Storage error: ${error.message}` }, { status: 500 });
    }

    return NextResponse.json({ path, signedUrl: data.signedUrl });
  } catch (e) {
    return NextResponse.json(
      { error: `Server error preparing upload: ${(e as Error).message}` },
      { status: 500 }
    );
  }
}
