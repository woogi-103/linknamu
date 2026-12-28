import { NextResponse } from "next/server";
import { DB_NAME, getMongoClient } from "@/lib/mongodb";
import { links } from "@/data/profile";

const COLLECTION = "clicks";
const validIds = new Set(links.map((link) => link.id));

export const dynamic = "force-dynamic";

// 링크별 클릭 수 조회
export async function GET() {
  const clientPromise = getMongoClient();
  if (!clientPromise) {
    return NextResponse.json(
      { error: "MONGODB_URI가 설정되지 않았습니다." },
      { status: 503 },
    );
  }

  const client = await clientPromise;
  const docs = await client
    .db(DB_NAME)
    .collection<{ _id: string; count: number }>(COLLECTION)
    .find()
    .toArray();

  const counts = Object.fromEntries(docs.map((d) => [d._id, d.count]));
  return NextResponse.json(counts);
}

// 링크 클릭 1회 기록
export async function POST(request: Request) {
  let id: unknown;
  try {
    ({ id } = await request.json());
  } catch {
    return NextResponse.json({ error: "잘못된 요청입니다." }, { status: 400 });
  }

  if (typeof id !== "string" || !validIds.has(id)) {
    return NextResponse.json({ error: "알 수 없는 링크입니다." }, { status: 400 });
  }

  const clientPromise = getMongoClient();
  if (!clientPromise) {
    return NextResponse.json(
      { error: "MONGODB_URI가 설정되지 않았습니다." },
      { status: 503 },
    );
  }

  const client = await clientPromise;
  await client
    .db(DB_NAME)
    .collection<{ _id: string; count: number }>(COLLECTION)
    .updateOne({ _id: id }, { $inc: { count: 1 } }, { upsert: true });

  return NextResponse.json({ ok: true });
}
