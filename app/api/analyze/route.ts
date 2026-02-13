import { getBrandData } from "../../lib/mockData";
import { getTestReportAsBrandData } from "../../lib/testReportData";

type AnalyzePayload = {
  brandName: string;
  industry: string;
  competitors?: string[];
};

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as AnalyzePayload;
    const { brandName, industry, competitors = [] } = body;

    if (!brandName || !industry) {
      return Response.json(
        { error: "brandName and industry are required" },
        { status: 400 }
      );
    }

    await new Promise((resolve) => setTimeout(resolve, 800));

    const testData = getTestReportAsBrandData(brandName);
    const brandData = testData ?? getBrandData(brandName, industry, competitors);

    return Response.json(brandData);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return Response.json({ error: message }, { status: 500 });
  }
}
