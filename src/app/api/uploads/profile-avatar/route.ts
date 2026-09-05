import { createHash } from "node:crypto";
import { NextResponse } from "next/server";
import { getCloudinaryServerEnv } from "@/lib/server-env";

const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024;

function buildCloudinarySignature(input: string, apiSecret: string) {
  return createHash("sha1")
    .update(`${input}${apiSecret}`)
    .digest("hex");
}

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const file = formData.get("file");

    if (!(file instanceof File)) {
      return NextResponse.json({ error: "File upload is required." }, { status: 400 });
    }

    if (!file.type.startsWith("image/")) {
      return NextResponse.json({ error: "Chi cho phep upload file hinh anh." }, { status: 400 });
    }

    if (file.size > MAX_FILE_SIZE_BYTES) {
      return NextResponse.json({ error: "Anh dai dien phai nho hon 5MB." }, { status: 400 });
    }

    const { cloudName, apiKey, apiSecret, profileFolder } = getCloudinaryServerEnv();
    const timestamp = Math.floor(Date.now() / 1000);
    const signaturePayload = `folder=${profileFolder}&timestamp=${timestamp}`;
    const signature = buildCloudinarySignature(signaturePayload, apiSecret);

    const uploadFormData = new FormData();
    uploadFormData.append("file", file);
    uploadFormData.append("api_key", apiKey);
    uploadFormData.append("timestamp", String(timestamp));
    uploadFormData.append("folder", profileFolder);
    uploadFormData.append("signature", signature);

    const uploadResponse = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/image/upload`, {
      method: "POST",
      body: uploadFormData,
    });

    const uploadPayload = await uploadResponse.json().catch(() => null) as
      | { secure_url?: string; error?: { message?: string } }
      | null;

    if (!uploadResponse.ok || !uploadPayload?.secure_url) {
      return NextResponse.json(
        { error: uploadPayload?.error?.message || "Khong the tai anh len Cloudinary." },
        { status: uploadResponse.status || 500 },
      );
    }

    return NextResponse.json({ url: uploadPayload.secure_url });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Khong the tai anh len." },
      { status: 500 },
    );
  }
}
