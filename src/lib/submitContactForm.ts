export type ContactFormData = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

export function getContactFormEndpoint(): string | undefined {
  const endpoint = import.meta.env.VITE_GOOGLE_SHEETS_WEB_APP_URL as string | undefined;
  return endpoint?.trim() || undefined;
}

function toFormBody(data: ContactFormData): URLSearchParams {
  const params = new URLSearchParams();
  params.set("name", data.name);
  params.set("email", data.email);
  params.set("subject", data.subject);
  params.set("message", data.message);
  return params;
}

/**
 * Google Apps Script cannot be read via fetch() because it omits CORS headers.
 * Iframe submissions also fail with 403 on the googleusercontent redirect page.
 * sendBeacon / no-cors POST sends data without needing to read the response.
 */
export async function submitContactForm(data: ContactFormData): Promise<void> {
  const endpoint = getContactFormEndpoint();

  if (!endpoint) {
    throw new Error("Contact form is not configured. Add VITE_GOOGLE_SHEETS_WEB_APP_URL to your environment.");
  }

  if (!endpoint.includes("/macros/s/") || !endpoint.endsWith("/exec")) {
    throw new Error("Use the deployed Web App /exec URL, not a /dev or googleusercontent link.");
  }

  const body = toFormBody(data);
  const payload = new Blob([body.toString()], { type: "application/x-www-form-urlencoded" });

  if (typeof navigator.sendBeacon === "function" && navigator.sendBeacon(endpoint, payload)) {
    return;
  }

  try {
    await fetch(endpoint, {
      method: "POST",
      mode: "no-cors",
      body,
    });
  } catch {
    throw new Error("Network error while sending your message. Please try again or email directly.");
  }
}
