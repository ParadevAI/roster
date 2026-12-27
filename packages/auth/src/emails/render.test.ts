import { render } from "@react-email/components";
import { expect, it } from "vitest";

import { InvitationEmail } from "./invitation";
import { MagicLinkEmail } from "./magic-link";

const url = "https://example.test/verify?token=abc&next=home";

it.each([
  {
    action: "Sign in",
    email: MagicLinkEmail({ url, expiresInMinutes: 10 }),
  },
  {
    action: "Accept invitation",
    email: InvitationEmail({
      url,
      inviterName: "Taylor",
      organizationName: "Research & Development",
      expiresInDays: 7,
    }),
  },
])("preserves the $action link in plain text", async ({ action, email }) => {
  const text = await render(email, { plainText: true });
  expect(text).toContain(action);
  expect(text).toContain(url);
});
