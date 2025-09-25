export async function POST(req: Request) {
  const { brandName, industry, audience } = await req.json();
}
