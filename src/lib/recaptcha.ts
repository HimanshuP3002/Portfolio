
import "server-only";

import { z } from "zod";

const recaptchaResponseSchema = z.object({
    success: z.boolean(),
    hostname: z.string().optional(),
    "error-codes": z.array(z.string()).optional(),
});

type RecaptchaVerification = "verified" | "rejected" | "unavailable";

export async function verifyRecaptcha(
    token: string
): Promise<RecaptchaVerification> {
    const secret = process.env.RECAPTCHA_SECRET_KEY?.trim();
    const allowedHostnames = (
        process.env.RECAPTCHA_ALLOWED_HOSTNAMES ?? ""
    )
        .split(",")
        .map((hostname) => hostname.trim().toLowerCase())
        .filter(Boolean);

    if (!secret || allowedHostnames.length === 0) {
        return "unavailable";
    }

    try {
        const response = await fetch(
            "https://www.google.com/recaptcha/api/siteverify",
            {
                method: "POST",
                body: new URLSearchParams({ secret, response: token }),
                cache: "no-store",
                signal: AbortSignal.timeout(10000),
            }
        );

        if (!response.ok) {
            return "unavailable";
        }

        const result = recaptchaResponseSchema.safeParse(await response.json());

        if (!result.success) {
            return "unavailable";
        }

        const { success, hostname, "error-codes": errorCodes = [] } = result.data;

        if (
            errorCodes.includes("missing-input-secret") ||
            errorCodes.includes("invalid-input-secret") ||
            (success && errorCodes.length > 0)
        ) {
            return "unavailable";
        }

        return success && hostname && allowedHostnames.includes(hostname.toLowerCase())
            ? "verified"
            : "rejected";
    } catch {
        return "unavailable";
    }
}
