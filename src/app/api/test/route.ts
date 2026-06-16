import { connectDB } from "@/src/lib/mongodb";

export async function GET() {
  try {
    await connectDB();

    return Response.json({
      success: true,
      message: "MongoDB Connected Successfully",
    });
  } catch (error) {
    return Response.json({
      success: false,
      message: "Database Connection Failed",
    });
  }
}
