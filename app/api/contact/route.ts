import { NextRequest, NextResponse } from "next/server";

const MAX_ATTACHMENT_BYTES = 5 * 1024 * 1024; // 5 MB
const ALLOWED_EXTENSIONS = /\.(pdf|doc|docx|png|jpe?g|gif|webp|svg)$/i;
const ALLOWED_MIME_TYPES = new Set([
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
]);

function isAllowedAttachment(file: File): boolean {
  if (file.type.startsWith("image/") || ALLOWED_MIME_TYPES.has(file.type)) {
    return true;
  }
  return ALLOWED_EXTENSIONS.test(file.name);
}

export async function POST(request: NextRequest) {
  try {
    const contentType = request.headers.get("content-type") || "";
    let name = "";
    let firstName = "";
    let lastName = "";
    let email = "";
    let company = "";
    let service = "";
    let topic = "";
    let message = "";
    let source = "contact-form";
    let attachmentInfo: { name: string; type: string; size: number } | null = null;

    if (contentType.includes("multipart/form-data")) {
      const formData = await request.formData();
      name = String(formData.get("name") ?? "");
      firstName = String(formData.get("firstName") ?? "");
      lastName = String(formData.get("lastName") ?? "");
      email = String(formData.get("email") ?? "");
      company = String(formData.get("company") ?? "");
      service = String(formData.get("service") ?? "");
      topic = String(formData.get("topic") ?? "");
      message = String(formData.get("message") ?? "");
      source = String(formData.get("source") ?? "chatbot");

      const file = formData.get("attachment");
      if (file instanceof File && file.size > 0) {
        if (!isAllowedAttachment(file)) {
          return NextResponse.json(
            {
              success: false,
              message: "Only PDF, DOC, DOCX, and image files are supported.",
            },
            { status: 400 }
          );
        }
        if (file.size > MAX_ATTACHMENT_BYTES) {
          return NextResponse.json(
            {
              success: false,
              message: "Attachment exceeds the 5 MB file size limit.",
            },
            { status: 400 }
          );
        }
        attachmentInfo = {
          name: file.name,
          type: file.type || "application/octet-stream",
          size: file.size,
        };
      }
    } else {
      const body = await request.json();
      name = body.name || "";
      firstName = body.firstName || "";
      lastName = body.lastName || "";
      email = body.email || "";
      company = body.company || "";
      service = body.service || "";
      topic = body.topic || "";
      message = body.message || "";
      source = body.source || "contact-form";
    }

    const resolvedName = (name || [firstName, lastName].filter(Boolean).join(" ")).trim();
    const resolvedService = service || topic || "General";

    if (!resolvedName || !email || !message.trim()) {
      return NextResponse.json(
        {
          success: false,
          message: "Name, email, and project description are required.",
        },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      return NextResponse.json(
        {
          success: false,
          message: "Please provide a valid email address.",
        },
        { status: 400 }
      );
    }

    // Simulate enterprise backend logging / notification dispatch
    console.log("Enterprise Project Inquiry Received:", {
      source,
      name: resolvedName,
      email: email.trim(),
      company: company || "N/A",
      service: resolvedService,
      message: message.trim(),
      attachment: attachmentInfo,
      timestamp: new Date().toISOString(),
    });

    return NextResponse.json(
      {
        success: true,
        attachment: attachmentInfo,
        message: attachmentInfo
          ? `Your enquiry and attachment (${attachmentInfo.name}) have been sent to our team. Our senior architecture team will reach out within 2 business hours.`
          : "Your inquiry has been received. Our senior architecture team will reach out within 2 business hours.",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error in /api/contact:", error);
    return NextResponse.json(
      {
        success: false,
        message: "Internal server error while processing inquiry.",
      },
      { status: 500 }
    );
  }
}
