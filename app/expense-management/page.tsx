"use client";

import { useState } from "react";
import {
  Banknote,
  Building2,
  CheckCircle2,
  ClipboardCheck,
  Download,
  FileText,
  ReceiptText,
  ShieldCheck,
  UserCircle,
  Users,
  Wallet
} from "lucide-react";

import { AccentBar } from "@/components/AccentBar/AccentBar";
import { BackLink } from "@/components/BackLink/BackLink";
import { ExploreMore } from "@/components/ExploreMore/ExploreMore";
import { FooterStrip } from "@/components/FooterStrip/FooterStrip";
import { RoleCard } from "@/components/RoleCard/RoleCard";

import styles from "./page.module.css";

const roles = [
  {
    icon: UserCircle,
    name: "Employee",
    description: "Raise reimbursement and advance requests, upload bills, and track approval status"
  },
  {
    icon: ClipboardCheck,
    name: "Manager",
    description: "Verify submitted expenses and approve or reject reimbursement and advance requests"
  },
  {
    icon: Users,
    name: "HR",
    description: "Review requests and bills after manager approval, keeping the process compliant"
  },
  {
    icon: Wallet,
    name: "Accounts",
    description: "Confirm payments, close settled requests, and download bills for accounting"
  }
] as const;

const fields = [
  {
    icon: ReceiptText,
    title: "Reimbursement requests",
    description: "Upload bills for a selected month - the system extracts expense details automatically"
  },
  {
    icon: Banknote,
    title: "Advance requests",
    description: "Raise an advance with amount and purpose, then settle it with bills once spent"
  },
  {
    icon: ShieldCheck,
    title: "Manager & HR approval",
    description: "Every request moves through verification and approval before payment"
  },
  {
    icon: CheckCircle2,
    title: "Payment confirmation",
    description: "Accounts confirms payment with a payment ID once processed outside the platform"
  },
  {
    icon: Download,
    title: "Bill downloads",
    description: "Export all bills as a ZIP with an auto-generated expense sheet, by month or employee"
  },
  {
    icon: Building2,
    title: "Balance carry-forward",
    description: "Any remaining advance balance is automatically adjusted against the next request"
  }
] as const;

type RoleKey = "employee" | "manager" | "hr" | "accounts";

const roleTabs: { key: RoleKey; label: string }[] = [
  { key: "employee", label: "Employee" },
  { key: "manager", label: "Manager" },
  { key: "hr", label: "HR" },
  { key: "accounts", label: "Accounts" }
];

const stepsByRole: Record<RoleKey, { number: string; title: string; description: string }[]> = {
  employee: [
    {
      number: "01",
      title: "Sign in",
      description:
        "Open bills.recircle.in and sign in with your official @recircle.in Google account. You'll land on the Reimbursement Dashboard."
    },
    {
      number: "02",
      title: "Start a new request",
      description:
        "Click \"New Request\" and choose Reimbursement or Advance. For reimbursement, select the month you're submitting bills for."
    },
    {
      number: "03",
      title: "Upload bills",
      description:
        "Use \"Bulk Upload Bills\" or add them one by one. The system uploads each file and automatically extracts the expense details."
    },
    {
      number: "04",
      title: "Review and submit",
      description:
        "Check each extracted entry, correct anything misread, verify the total, and click \"Review & Submit for Approval.\" You can also save as a draft to finish later."
    },
    {
      number: "05",
      title: "Track status",
      description:
        "For an advance, raise the request with an amount and purpose, then submit bills once it's paid. Track every request under \"My Reimbursements & Advances.\""
    }
  ],
  manager: [
    {
      number: "01",
      title: "Sign in",
      description: "Sign in at bills.recircle.in with your official Google account to reach the Dashboard."
    },
    {
      number: "02",
      title: "Open the approval queue",
      description:
        "Visit the Approval Queue to see pending reimbursement and advance requests. Click a request to view its full details."
    },
    {
      number: "03",
      title: "Verify expenses",
      description:
        "Click \"Verify\" to review each bill and expense entry against the details submitted. Make corrections where needed, then move to the next."
    },
    {
      number: "04",
      title: "Approve or reject",
      description:
        "Once all expenses are verified, click \"Approve\" to complete the request. Individual bills that don't check out can be rejected without blocking the rest."
    }
  ],
  hr: [
    {
      number: "01",
      title: "Sign in",
      description: "Sign in at bills.recircle.in with your official Google account to reach the Dashboard."
    },
    {
      number: "02",
      title: "Review manager-approved requests",
      description:
        "Open the Approval Queue to see requests that have cleared manager review, and open one to see the summary and expense entries."
    },
    {
      number: "03",
      title: "Verify and approve",
      description:
        "Verify each expense entry, make corrections if required, then approve the request. Bills that don't hold up can be rejected individually."
    },
    {
      number: "04",
      title: "Review advance bills",
      description:
        "For advances, review submitted bills against the approved amount and submit the bill review once everything checks out."
    }
  ],
  accounts: [
    {
      number: "01",
      title: "Sign in",
      description: "Sign in at bills.recircle.in with your official Google account to reach the Dashboard."
    },
    {
      number: "02",
      title: "View pending payments",
      description:
        "Visit the Finance and Payment Queue to see requests awaiting payment, both reimbursements and approved advances."
    },
    {
      number: "03",
      title: "Confirm payment",
      description:
        "Process the payment outside the platform, then click \"Confirm Payment\" and add the payment ID to close the loop."
    },
    {
      number: "04",
      title: "Close settled advances",
      description:
        "Once an employee's advance bills are approved by Manager and HR, review them and click \"Close Request\" to mark the advance as settled."
    },
    {
      number: "05",
      title: "Download bills",
      description:
        "Click \"Download Bills (ZIP)\" for accounting records - it includes every submitted bill plus an auto-generated expense sheet, by month or by employee."
    }
  ]
};

const notes = [
  {
    title: "Google sign-in only",
    description:
      "Access is tied to your official @recircle.in Google account - there's no separate password to manage."
  },
  {
    title: "Bills extracted automatically",
    description:
      "Uploaded bills are read automatically to fill in expense details - always review before submitting for approval."
  },
  {
    title: "Advances settle against bills",
    description:
      "Submit bills against an advance once it's paid. Any balance left after approval carries forward to your next request."
  },
  {
    title: "Two-step approval",
    description:
      "Every request is verified by a Manager and then HR before it reaches Accounts for payment - reject at the bill level, not the whole request."
  }
] as const;

const exploreItems = [
  {
    href: "/ocr-bizcard/",
    category: "Document OCR",
    name: "OCR for Business Cards",
    description: "Turn a stack of business cards into a clean, exportable contact list.",
  },
  {
    href: "/mrf-platform/",
    category: "Recycling Operations",
    name: "MRF Platform",
    description: "Replace manual sheets at the MRF with a fully digital workflow.",
  },
];

export default function ExpenseManagementPage() {
  const [activeRole, setActiveRole] = useState<RoleKey>("employee");

  return (
    <main>
      <AccentBar />
      <BackLink />

      <section className={styles.heroSection}>
        <div className={styles.heroText}>
          <p className={styles.eyebrow}>Accounts & Operations</p>
          <h1 className={styles.title}>
            Reimbursements and advances, <span>tracked from request to payment.</span>
          </h1>
          <p>
            Raise a request, upload your bills, and let the system extract the details. Every
            request moves through manager and HR approval before Accounts confirms payment - fully
            tracked, no spreadsheets or email threads.
          </p>
          <a className={styles.primaryButton} href="https://bills.recircle.in/" target="_blank" rel="noreferrer">
            Open Expense Management
          </a>
          <p className={styles.accessNote}>
            Sign in with your @recircle.in Google account | Desktop and mobile
          </p>
        </div>

        <div className={styles.browserFrame}>
          <div className={styles.browserTop}>
            <span className={`${styles.dot} ${styles.red}`} />
            <span className={`${styles.dot} ${styles.yellow}`} />
            <span className={`${styles.dot} ${styles.green}`} />
          </div>
          <div className={styles.browserBody}>
            <div className={styles.requestVisual}>
              <span className={styles.requestBadge}>Reimbursement</span>
              <span className={styles.requestAmount} />
              <span className={styles.requestLineShort} />
            </div>
            <div className={styles.statusTrack}>
              {["Submitted", "Manager", "HR", "Paid"].map((stage, index) => (
                <div key={stage} className={styles.statusStep}>
                  <span
                    className={`${styles.statusDot} ${index < 3 ? styles.statusDotDone : ""}`}
                  />
                  <span className={styles.statusLabel}>{stage}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className={styles.rolesSection}>
        <div className={styles.sectionHead}>
          <p className={styles.sectionEyebrow}>Who is this for</p>
          <h2>Built for every step of the approval chain</h2>
        </div>
        <div className={styles.rolesGrid}>
          {roles.map((role) => (
            <RoleCard key={role.name} {...role} />
          ))}
        </div>
      </section>

      <section className={styles.extractSection}>
        <div className={styles.sectionHead}>
          <p className={styles.sectionEyebrow}>What you can do</p>
          <h2>Every stage of an expense, in one platform.</h2>
          <p className={styles.subtext}>
            From raising a request to closing it out after payment, Expense Management keeps
            reimbursements and advances moving through a clear, trackable pipeline.
          </p>
        </div>
        <div className={styles.grid3}>
          {fields.map((field) => {
            const Icon = field.icon;
            return (
              <article key={field.title} className={styles.fieldTile}>
                <div className={styles.fieldHead}>
                  <Icon size={18} />
                  <h3 className={styles.fieldTitle}>{field.title}</h3>
                </div>
                <p className={styles.fieldDescription}>{field.description}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className={styles.stepsSection}>
        <div className={styles.sectionHead}>
          <p className={styles.sectionEyebrow}>How to use it</p>
          <h2>Step by step, by role</h2>
          <p className={styles.subtext}>
            The flow looks a little different depending on your role. Pick yours to see the exact
            steps.
          </p>
        </div>

        <div className={styles.roleTabs} role="tablist" aria-label="Select your role">
          {roleTabs.map((tab) => (
            <button
              key={tab.key}
              type="button"
              role="tab"
              aria-selected={activeRole === tab.key}
              className={`${styles.roleTab} ${activeRole === tab.key ? styles.roleTabActive : ""}`}
              onClick={() => setActiveRole(tab.key)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className={styles.stepsList}>
          {stepsByRole[activeRole].map((step) => (
            <article key={step.number} className={styles.step}>
              <div className={styles.stepNumber}>{step.number}</div>
              <div className={styles.stepText}>
                <h3 className={styles.stepTitle}>{step.title}</h3>
                <p className={styles.stepDescription}>{step.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.mediaSection}>
        <div className={styles.sectionHead}>
          <p className={styles.sectionEyebrow}>Learn more</p>
          <h2>Watch the launch demo or read the manuals</h2>
        </div>
        <div className={styles.mediaGrid}>
          <div className={styles.videoWrapper}>
            <iframe
              className={styles.videoFrame}
              src="https://drive.google.com/file/d/1c_PT4lSihReol9iGKtBCiWyGLXmWRLI4/preview"
              allow="autoplay"
              allowFullScreen
              title="Expense Management - launch and demonstration video"
            />
          </div>
          <div className={styles.manualList}>
            {[
              {
                href: "https://docs.google.com/document/d/1AvBSF4fb9XTZ8-CmAjRjbirwFELJrmr7cG33_ZtJI_U/edit?usp=sharing",
                title: "Employee manual",
                description: "Raising reimbursement and advance requests, uploading bills, and tracking status."
              },
              {
                href: "https://docs.google.com/document/d/1P0IJHsphP99Sye6__tEqHi9CsymZfgxxdToJr9pTvo4/edit?usp=sharing",
                title: "Manager manual",
                description: "Reviewing, verifying, and approving reimbursement and advance requests."
              },
              {
                href: "https://docs.google.com/document/d/1gjOeigFd8TzCXMzUl3vHLYvcrkZlnc3uZGP5HeY1EjQ/edit?usp=sharing",
                title: "HR manual",
                description: "Second-level verification and approval after manager review."
              },
              {
                href: "https://docs.google.com/document/d/1AWr_8UIPEMhQ6ZMdw_O6YoCXIIy1_Nh230680Mh62yo/edit?usp=sharing",
                title: "Accounts manual",
                description: "Confirming payments, closing advances, and downloading bills."
              }
            ].map((manual) => (
              <a key={manual.href} className={styles.manualCard} href={manual.href} target="_blank" rel="noreferrer">
                <FileText size={18} className={styles.manualIcon} />
                <div>
                  <h3 className={styles.manualTitle}>{manual.title}</h3>
                  <p className={styles.manualDescription}>{manual.description}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.notesSection}>
        <div className={styles.sectionHead}>
          <p className={styles.sectionEyebrow}>Good to know</p>
          <h2>A few things before you start</h2>
        </div>
        <div className={styles.notesGrid}>
          {notes.map((note) => (
            <article key={note.title} className={styles.noteTile}>
              <h3>{note.title}</h3>
              <p>{note.description}</p>
            </article>
          ))}
        </div>
      </section>

      <ExploreMore items={exploreItems} />

      <FooterStrip />
    </main>
  );
}
