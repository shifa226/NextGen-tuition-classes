import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { sendAdmissionEmail } from "@/lib/email";
import {
  validateAdmissionForm,
  hasValidationErrors,
  type AdmissionFormData,
} from "@/lib/validation";
import { isAdminAuthenticated } from "@/lib/auth";

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as AdmissionFormData;

    const errors = validateAdmissionForm(body);
    if (hasValidationErrors(errors)) {
      return NextResponse.json(
        { error: "Validation failed", errors },
        { status: 400 }
      );
    }

    const phone = body.phone.replace(/\D/g, "");

    const inquiry = await prisma.admissionInquiry.create({
      data: {
        studentName: body.studentName.trim(),
        parentName: body.parentName.trim(),
        phone,
        email: body.email.trim().toLowerCase(),
        classLevel: body.classLevel,
        subjects: JSON.stringify(body.subjects),
      },
    });

    try {
      await sendAdmissionEmail({
        studentName: inquiry.studentName,
        parentName: inquiry.parentName,
        phone: inquiry.phone,
        email: inquiry.email,
        classLevel: body.classLevel,
        subjects: body.subjects,
      });
    } catch (emailError) {
      console.error("Email send failed:", emailError);
    }

    return NextResponse.json(
      { success: true, id: inquiry.id },
      { status: 201 }
    );
  } catch (error) {
    console.error("Admission submission error:", error);
    return NextResponse.json(
      { error: "Failed to submit admission inquiry" },
      { status: 500 }
    );
  }
}

export async function GET() {
  const authenticated = await isAdminAuthenticated();
  if (!authenticated) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const inquiries = await prisma.admissionInquiry.findMany({
      orderBy: { createdAt: "desc" },
    });

    const formatted = inquiries.map((inquiry) => ({
      ...inquiry,
      subjects: JSON.parse(inquiry.subjects) as string[],
    }));

    return NextResponse.json(formatted);
  } catch (error) {
    console.error("Fetch inquiries error:", error);
    return NextResponse.json(
      { error: "Failed to fetch inquiries" },
      { status: 500 }
    );
  }
}
