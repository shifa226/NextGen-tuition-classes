import { NextResponse } from "next/server";
import * as XLSX from "xlsx";
import { prisma } from "@/lib/prisma";
import { isAdminAuthenticated } from "@/lib/auth";

export async function GET() {
  const authenticated = await isAdminAuthenticated();
  if (!authenticated) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const inquiries = await prisma.admissionInquiry.findMany({
      orderBy: { createdAt: "desc" },
    });

    const rows = inquiries.map((inquiry) => ({
      "Student Name": inquiry.studentName,
      "Parent Name": inquiry.parentName,
      Phone: inquiry.phone,
      Email: inquiry.email,
      Class: inquiry.classLevel,
      Subjects: (JSON.parse(inquiry.subjects) as string[]).join(", "),
      "Submitted At": inquiry.createdAt.toLocaleString("en-IN", {
        timeZone: "Asia/Kolkata",
      }),
    }));

    const worksheet = XLSX.utils.json_to_sheet(rows);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Admissions");

    const buffer = XLSX.write(workbook, { type: "buffer", bookType: "xlsx" });

    return new NextResponse(buffer, {
      headers: {
        "Content-Type":
          "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        "Content-Disposition": `attachment; filename="nextgen-admissions-${new Date().toISOString().split("T")[0]}.xlsx"`,
      },
    });
  } catch (error) {
    console.error("Export error:", error);
    return NextResponse.json(
      { error: "Failed to export inquiries" },
      { status: 500 }
    );
  }
}
