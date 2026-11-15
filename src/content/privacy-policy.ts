import { LINKS, SITE_CONFIG, SUPPORTED_SITES } from "@/config/site";
import { DATA_FLOWS_INTRO, LOCAL_PROCESSING, NEVER_WATCHED_FIELDS, STORED_LOCALLY } from "@/content/privacy";

/**
 * Every statement here was checked against the extension's source and its README's "Privacy and security" and
 * "Permissions" sections. When the extension changes how it handles text or settings, update this file and
 * POLICY_LAST_UPDATED together.
 */

export const POLICY_TITLE = "Privacy Policy";

export const POLICY_LAST_UPDATED = "2026-11-15";

export const POLICY_DESCRIPTION =
  "What the WriteBetter Chrome extension does with your text and settings: what stays on your computer, when text goes to an online service, and what is saved.";

export const POLICY_SUMMARY = [
  "WriteBetter has no server of its own, no account, and no analytics, ads or tracking. Its developer never receives your text, your settings or your API keys.",
  "Spelling, grammar, tense and tone checks run inside the extension, on your computer.",
  "Your text goes to an online service in three cases only, and each starts with a button or shortcut you press. One of them, the popup's online grammar check, is on by default and can be turned off.",
  "What you write is not saved. Your settings, ignored words and optional AI API keys stay in Chrome's storage on your computer.",
];

export type OnlineService = {
  name: string;
  role: string;
  policyLabel: string;
  policyUrl: string;
};

const AI_PROVIDER_ROLE = "AI rewriting, if you choose it as your provider";

export const ONLINE_SERVICES: OnlineService[] = [
  {
    name: "LanguageTool",
    role: "Online grammar check in the popup",
    policyLabel: "LanguageTool privacy policy",
    policyUrl: "https://languagetool.org/legal/privacy",
  },
  {
    name: "Google Gemini",
    role: AI_PROVIDER_ROLE,
    policyLabel: "Gemini API terms",
    policyUrl: "https://ai.google.dev/gemini-api/terms",
  },
  {
    name: "Groq",
    role: AI_PROVIDER_ROLE,
    policyLabel: "Groq privacy policy",
    policyUrl: "https://groq.com/privacy-policy/",
  },
  {
    name: "OpenRouter",
    role: AI_PROVIDER_ROLE,
    policyLabel: "OpenRouter privacy policy",
    policyUrl: "https://openrouter.ai/privacy",
  },
];

export type PolicyDetail = "dataFlows" | "onlineServices" | "permissions";

export type PolicyLink = {
  label: string;
  href: string;
};

/** Rendered in this order: paragraphs, items, detail, notes, links. */
export type PolicySection = {
  id: string;
  title: string;
  paragraphs?: string[];
  items?: string[];
  detail?: PolicyDetail;
  notes?: string[];
  links?: PolicyLink[];
};

export const POLICY_SECTIONS: PolicySection[] = [
  {
    id: "your-text",
    title: "The text you write",
    paragraphs: [
      `To suggest corrections, WriteBetter reads the text in the field you are typing in on the websites where it is active, and the text you type or paste into its popup. It is active on ${SUPPORTED_SITES.join(", ")}, and on any site you add in Settings.`,
      "That text is checked inside the extension, on your computer. It is not sent anywhere except in the three cases listed below. These always run on your computer:",
    ],
    items: LOCAL_PROCESSING,
    notes: [
      NEVER_WATCHED_FIELDS,
      "While Show suggestions on websites is off, WriteBetter does not listen to any field on any page.",
    ],
  },
  {
    id: "saved-on-your-computer",
    title: "What is saved on your computer",
    paragraphs: ["What you write is not saved. Chrome's local extension storage, on your computer, keeps only:"],
    items: STORED_LOCALLY,
    notes: [
      "Your settings include the sites you added or paused, the Online grammar check switch and, for AI rewriting, the provider and model you chose and an optional backup API key.",
      "API keys are stored unencrypted and are not synced to your Google account. They are sent only to the provider you chose, in a request header over HTTPS.",
      "If you open Settings from the popup, the text in the popup waits in Chrome's in-memory session storage until the popup opens again, and is then deleted. Closing Chrome deletes it too.",
      "Removing the extension deletes everything it saved.",
    ],
  },
  {
    id: "when-text-leaves",
    title: "When your text leaves your computer",
    paragraphs: [DATA_FLOWS_INTRO],
    detail: "dataFlows",
    notes: [
      "In each case the text goes straight from your browser to that service over HTTPS. WriteBetter has no server, so nothing passes through one. Like any web request, these services also see your IP address.",
      "Checks as you type on websites never use an online service.",
      "A LanguageTool server you run yourself listens on localhost, so using it sends nothing to the internet. WriteBetter contacts it only after you turn it on in Settings.",
    ],
  },
  {
    id: "online-services",
    title: "The services that receive your text",
    paragraphs: [
      "WriteBetter does not control these services. Once your text reaches one of them, that service's own terms and privacy policy apply, so read them before you send work or confidential messages.",
    ],
    detail: "onlineServices",
    notes: ["For AI rewriting, you choose the provider and use your own account and API key with it."],
  },
  {
    id: "never",
    title: "What WriteBetter never does",
    items: [
      "Ask you to create an account or sign in",
      "Send analytics, telemetry or crash reports",
      "Show ads, or sell your data to anyone",
      "Keep a record of the sites you visit",
      "Send your text, settings or API keys to its developer",
    ],
  },
  {
    id: "permissions",
    title: "Permissions",
    paragraphs: ["Chrome asks you to approve these permissions. Each one is used only for the reason given."],
    detail: "permissions",
  },
  {
    id: "your-choices",
    title: "Your choices",
    items: [
      "Turn off Online grammar check in the popup to keep Fix Grammar and Fix Everything on your computer.",
      "Leave AI rewriting without an API key and it never runs. Remove key deletes the keys you saved.",
      "Turn off Show suggestions on websites, or pause or remove a single site, in Settings. Removing a site you added gives its access back to Chrome.",
      "Remove words from your ignored words in Settings.",
      "Remove the extension to delete everything it saved.",
    ],
    notes: [
      "The developer holds no data about you, so there is nothing on a server to access, correct, export or delete.",
    ],
  },
  {
    id: "limited-use",
    title: "Chrome Web Store Limited Use",
    paragraphs: [
      "WriteBetter's use of your data complies with the Chrome Web Store User Data Policy, including its Limited Use requirements:",
    ],
    items: [
      "Your text and settings are used only to check and rewrite your writing, which is the extension's single purpose.",
      "Your text is transferred only to the service you asked to process it, and only to provide that feature.",
      "No data is used or transferred for advertising, and none is sold.",
      "The developer never receives your text, so no one at WriteBetter can read it.",
    ],
  },
  {
    id: "this-website",
    title: "This website",
    paragraphs: [
      "This website is a static site with no sign-up, no cookies and no analytics or tracking scripts. Its hosting provider may keep standard server logs, such as IP addresses and the pages requested, to run and protect the service.",
    ],
  },
  {
    id: "changes",
    title: "Changes to this policy",
    paragraphs: [
      "When a new version of WriteBetter changes how it handles your text or settings, this page is updated with that release, and the date at the top changes.",
    ],
  },
  {
    id: "contact",
    title: "Contact",
    paragraphs: [
      `WriteBetter is an open-source project by ${SITE_CONFIG.author.name}. To ask about this policy or about privacy in the extension, open an issue on GitHub. Issues are public, so leave out anything private.`,
    ],
    links: [
      { label: "Open an issue on GitHub", href: LINKS.issues },
      { label: "Read the source code", href: LINKS.repository },
    ],
  },
];
