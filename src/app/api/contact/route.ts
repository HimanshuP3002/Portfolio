
import { NextResponse } from "next/server";

import { contactSchema } from "@/lib/validations/contact";
import { verifyRecaptcha } from "@/lib/recaptcha";
import { getResendClient } from "@/lib/resend";

import { opportunityOptions } from "@/config/contact";

export const runtime = "nodejs";

export async function POST(request: Request) {
    try {
        const origin = request.headers.get("origin");
        const allowedOrigin = process.env.CONTACT_ALLOWED_ORIGIN;

        if (!allowedOrigin || origin !== allowedOrigin) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Request origin is not allowed.",
                },
                { status: 403 }
            );
        }

        const contentType =
            request.headers.get("content-type");

        if (!contentType?.includes("application/json")) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Invalid request format.",
                },
                { status: 415 }
            );
        }

        const rawBody = await request.text();

        if (new TextEncoder().encode(rawBody).length > 16384) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Request is too large.",
                },
                { status: 413 }
            );
        }

        let body: unknown;

        try {
            body = JSON.parse(rawBody);
        } catch {
            return NextResponse.json(
                {
                    success: false,
                    message: "Invalid request.",
                },
                { status: 400 }
            );
        }

        const validation =
            contactSchema.safeParse(body);

        if (!validation.success) {
            return NextResponse.json(
                {
                    success: false,
                    message:
                        validation.error.issues[0]?.message ??
                        "Please check your form details.",
                },
                { status: 400 }
            );
        }

        const data = validation.data;

        const verification = await verifyRecaptcha(
            data.recaptchaToken
        );

        if (verification === "unavailable") {
            return NextResponse.json(
                {
                    success: false,
                    message: "Security verification is temporarily unavailable. Please try again later.",
                },
                { status: 503 }
            );
        }

        if (verification === "rejected") {
            return NextResponse.json(
                {
                    success: false,
                    message:
                        "Security verification failed or expired. Please complete the new challenge and try again.",
                },
                { status: 403 }
            );
        }

        const fromEmail =
            process.env.CONTACT_FROM_EMAIL;

        const toEmail =
            process.env.CONTACT_TO_EMAIL;

        if (!fromEmail || !toEmail) {
            throw new Error(
                "Contact email configuration is missing."
            );
        }

        const opportunity =
            opportunityOptions.find(
                (item) => item.value === data.opportunity
            )?.label ?? "General Inquiry";

        const resend = getResendClient();

        const emailBody = [
            "NEW PORTFOLIO INQUIRY",
            "",
            `Name: ${data.name}`,
            `Email: ${data.email}`,
            `Opportunity: ${opportunity}`,
            `Subject: ${data.subject}`,
            "",
            "MESSAGE",
            "",
            data.message,
            "",
            "Sent through Portfolio 2.0",
            `Received: ${new Date().toISOString()}`,
        ].join("\n");

        const { error } = await resend.emails.send({
            from: `Portfolio Contact <${fromEmail}>`,

            to: [toEmail],

            replyTo: data.email,

            subject: `[Portfolio] ${data.subject}`,

            text: emailBody,
        });

        if (error) {
            console.error(
                "[Contact Email]",
                error.name
            );

            return NextResponse.json(
                {
                    success: false,
                    message:
                        "Unable to send your message right now. Please try again later.",
                },
                { status: 502 }
            );
        }

        return NextResponse.json({
            success: true,
            message:
                "Your message has been submitted successfully. Thank you for reaching out!",
        });
    } catch (error) {
        console.error(
            "[Contact API]",
            error instanceof Error
                ? error.name
                : "Unknown error"
        );

        return NextResponse.json(
            {
                success: false,
                message:
                    "Something went wrong. Please try again later.",
            },
            { status: 500 }
        );
    }
}
