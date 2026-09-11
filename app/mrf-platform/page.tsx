"use client";

import { useState } from "react";
import {
  Boxes,
  FileText,
  Layers,
  PackageSearch,
  Recycle,
  Scale,
  Settings,
  Truck,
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
    icon: Truck,
    name: "Driver",
    description: "Start a trip, record party collections, and upload material photos and challans on the go"
  },
  {
    icon: Users,
    name: "Supervisor",
    description: "Verify material inward, run segregation and baling, and manage inventory and purchase orders"
  },
  {
    icon: Wallet,
    name: "Management",
    description: "Track reconciliation against manual sheets, expenses, and dispatch across the whole facility"
  },
  {
    icon: Settings,
    name: "Admin",
    description: "Set up vehicles, buyers, drivers, and collection partners used across the platform"
  }
] as const;

const fields = [
  {
    icon: Truck,
    title: "Collection trips",
    description: "Drivers log party-wise material collection with photos and challans from the field"
  },
  {
    icon: PackageSearch,
    title: "Material inward",
    description: "BMC and purchase inward are recorded and verified with weighbridge slips before entering stock"
  },
  {
    icon: Recycle,
    title: "Segregation & baling",
    description: "Track material as it's segregated by type and baled, with weights calculated automatically"
  },
  {
    icon: Boxes,
    title: "Live inventory",
    description: "Mixed material, total inventory, and bale counts are always current - searchable by material"
  },
  {
    icon: FileText,
    title: "Purchase orders & dispatch",
    description: "Create POs, track balances, and record dispatches with full document uploads"
  },
  {
    icon: Scale,
    title: "Reconciliation & expenses",
    description: "Match system totals against manual sheet entries each month, and log facility expenses"
  }
] as const;

type RoleKey = "driver" | "inward" | "operations" | "inventory" | "finance" | "setup";

const roleTabs: { key: RoleKey; label: string }[] = [
  { key: "driver", label: "Driver" },
  { key: "inward", label: "Material Inward" },
  { key: "operations", label: "Operations" },
  { key: "inventory", label: "Inventory & Sales" },
  { key: "finance", label: "Reconciliation & Expenses" },
  { key: "setup", label: "Setup" }
];

const stepsByRole: Record<RoleKey, { number: string; title: string; description: string }[]> = {
  driver: [
    {
      number: "01",
      title: "Sign in and start a journey",
      description:
        "Open the ReCircle MRF Platform, sign in with your email and password, then select the vehicle number and date to start the journey."
    },
    {
      number: "02",
      title: "Select the party",
      description: "Choose the party the material is being collected from, confirm it, and continue."
    },
    {
      number: "03",
      title: "Add material details",
      description: "Select the material being collected, fill in the required details, and enter the net weight."
    },
    {
      number: "04",
      title: "Upload photos and challan",
      description:
        "Take or upload material photos and a clear photo of the receipt or challan, making sure everything is legible, then save the entry."
    },
    {
      number: "05",
      title: "Submit the party entry",
      description: "Enter the challan number, review the details and photos, then submit the party entry."
    },
    {
      number: "06",
      title: "Complete the trip",
      description: "Once all party entries for the trip are done, review them and click \"Complete Trip.\""
    }
  ],
  inward: [
    {
      number: "01",
      title: "Record BMC inward",
      description:
        "From the menu, open \"BMC Inward,\" enter the vehicle or source reference and date, add notes if needed, upload a vehicle photo, and record the entry."
    },
    {
      number: "02",
      title: "View BMC inward history",
      description: "Open the History tab to review any past entry's date, status, source information, and vehicle photo."
    },
    {
      number: "03",
      title: "Verify purchase inward",
      description:
        "Open \"Purchase Inward,\" select a pending entry, review the material details and photos, confirm the net weight, and upload the weighbridge slip."
    },
    {
      number: "04",
      title: "Accept the entry",
      description:
        "Add more weighbridge slips if needed, then click \"Accept\" to confirm the inward entry - or check past accepted entries under History."
    }
  ],
  operations: [
    {
      number: "01",
      title: "Record segregation",
      description:
        "Open \"Segregation,\" pick the date and source, check the available quantity, and add each output material with its details."
    },
    {
      number: "02",
      title: "Save the segregation",
      description:
        "Enable \"Direct Baling\" if the output should be recorded straight as bales, add more outputs if needed, then save the segregation record."
    },
    {
      number: "03",
      title: "Record baling",
      description:
        "Open \"Baling,\" select the date and material type, enter the number of bales and average bale weight, and confirm the calculated total weight."
    },
    {
      number: "04",
      title: "Review history",
      description: "Use the History tab on either screen to review past segregation sources, inputs, and outputs, or baling runs."
    }
  ],
  inventory: [
    {
      number: "01",
      title: "Check live inventory",
      description:
        "Open \"Mixed Material,\" \"Total Inventory,\" or \"Bales\" to see available quantity, latest movement, or bale counts per material - search to find a specific one."
    },
    {
      number: "02",
      title: "Create a purchase order",
      description:
        "Open \"Purchase Orders,\" click \"Create PO,\" enter the PO number, date, and buyer, then add each material with its quantity and rate."
    },
    {
      number: "03",
      title: "Track PO balances",
      description: "Open a PO to see ordered vs. available balance quantity, and view dispatches recorded against it."
    },
    {
      number: "04",
      title: "Add a dispatch",
      description:
        "From a PO's Dispatches tab, add a dispatch: date, invoice number, transporter, material, bale count, and weights, then upload the weigh slip, vehicle photos, LR copy, e-way bill, and invoice."
    },
    {
      number: "05",
      title: "Review the ledger",
      description: "Open \"Inventory Ledger\" to see every recorded movement, filterable and paginated for quick lookup."
    }
  ],
  finance: [
    {
      number: "01",
      title: "Run monthly reconciliation",
      description:
        "Open \"Reconciliation,\" select the month, and review system totals for inward, segregated, baled, dispatched, PO sales value, and closing inventory."
    },
    {
      number: "02",
      title: "Match against the sheet",
      description: "Enter the corresponding values from the manual sheet, add notes if anything differs, and save the reconciliation."
    },
    {
      number: "03",
      title: "Log an expense",
      description:
        "Open \"Expenses,\" select the date and bill date, enter who was paid, what for, and the category, then enter the amount paid."
    },
    {
      number: "04",
      title: "Track balances and history",
      description: "Review the remaining balance as you save an expense entry, and check History for everything logged previously."
    }
  ],
  setup: [
    {
      number: "01",
      title: "Add vehicles",
      description: "Open \"Vehicles\" from Setup, enter the vehicle number, and click Add - edit or remove any entry with the pencil or delete icon."
    },
    {
      number: "02",
      title: "Add buyers",
      description: "Open \"Buyers,\" enter the buyer name, and click Add - manage existing buyers the same way."
    },
    {
      number: "03",
      title: "Manage drivers",
      description:
        "Open \"Manage Drivers,\" enter the driver's name, email, and a password of at least 6 characters, then create the driver account."
    },
    {
      number: "04",
      title: "Add collection partners",
      description: "Open \"Collection Partners,\" enter the partner name and an optional Hindi name, then click Add."
    }
  ]
};

const notes = [
  {
    title: "Replaces manual sheets",
    description:
      "The platform is built to replace spreadsheet-based tracking at the MRF - inward, segregation, baling, and dispatch are all recorded digitally."
  },
  {
    title: "Photo and document proof",
    description:
      "Vehicle photos, weighbridge slips, challans, e-way bills, and invoices are uploaded at each stage for a verifiable audit trail."
  },
  {
    title: "Bilingual driver interface",
    description: "The driver's trip flow is available in English and Hindi to match how field teams actually work."
  },
  {
    title: "Reconciliation is manual by design",
    description:
      "Monthly reconciliation compares system totals against the existing sheet - use it to catch and log discrepancies, not to replace review."
  }
] as const;

const exploreItems = [
  {
    href: "/expense-management/",
    category: "Accounts & Operations",
    name: "Expense Management",
    description: "Raise, approve, and track reimbursements and advances end to end.",
  },
  {
    href: "/route-optimizer/",
    category: "Logistics",
    name: "Route Optimizer",
    description: "Plan optimized collection routes and area clusters.",
  },
];

export default function MrfPlatformPage() {
  const [activeRole, setActiveRole] = useState<RoleKey>("driver");

  return (
    <main>
      <AccentBar />
      <BackLink />

      <section className={styles.heroSection}>
        <div className={styles.heroText}>
          <p className={styles.eyebrow}>Recycling Operations</p>
          <h1 className={styles.title}>
            The MRF, run digitally. <span>No more sheets.</span>
          </h1>
          <p>
            From a driver's collection trip to inward, segregation, baling, inventory, dispatch,
            and monthly reconciliation - the MRF Platform replaces manual sheet tracking with one
            connected system, with photo and document proof at every step.
          </p>
          <a className={styles.primaryButton} href="https://mrf.recircle.in/" target="_blank" rel="noreferrer">
            Open MRF Platform
          </a>
          <p className={styles.accessNote}>
            Sign in with email and password | Driver interface in English and Hindi
          </p>
        </div>

        <div className={styles.browserFrame}>
          <div className={styles.browserTop}>
            <span className={`${styles.dot} ${styles.red}`} />
            <span className={`${styles.dot} ${styles.yellow}`} />
            <span className={`${styles.dot} ${styles.green}`} />
          </div>
          <div className={styles.browserBody}>
            <div className={styles.flowVisual}>
              <span className={styles.flowBadge}>Trip in progress</span>
              <span className={styles.flowAmount} />
              <span className={styles.flowLineShort} />
            </div>
            <div className={styles.pipelineTrack}>
              {["Inward", "Segregate", "Bale", "Dispatch"].map((stage, index) => (
                <div key={stage} className={styles.pipelineStep}>
                  <span
                    className={`${styles.pipelineDot} ${index < 3 ? styles.pipelineDotDone : ""}`}
                  />
                  <span className={styles.pipelineLabel}>{stage}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className={styles.rolesSection}>
        <div className={styles.sectionHead}>
          <p className={styles.sectionEyebrow}>Who is this for</p>
          <h2>Built for everyone at the facility</h2>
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
          <h2>Every stage of the MRF, in one platform.</h2>
          <p className={styles.subtext}>
            From the moment material arrives to the moment it's dispatched and reconciled, every
            step is tracked digitally, with documents attached at each stage.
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
            The supervisor and management flows span several areas of the platform. Pick a role or
            area to see the exact steps.
          </p>
        </div>

        <div className={styles.roleTabs} role="tablist" aria-label="Select a role or area">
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
          <h2>Read the manual or listen to the handover</h2>
        </div>
        <div className={styles.manualList}>
          <a
            className={styles.manualCard}
            href="https://docs.google.com/document/d/18AlCSEnMZ_hIXrsKG2pbtcd-6do4sPZXZ2DlAb3yg_M/edit?usp=sharing"
            target="_blank"
            rel="noreferrer"
          >
            <FileText size={18} className={styles.manualIcon} />
            <div>
              <h3 className={styles.manualTitle}>Full platform manual</h3>
              <p className={styles.manualDescription}>
                Driver trip flow plus the full supervisor and management guide - inward,
                segregation, baling, inventory, purchase orders, dispatch, reconciliation,
                expenses, and setup.
              </p>
            </div>
          </a>
          <a
            className={styles.manualCard}
            href="https://drive.google.com/file/d/1o3j6Y6vDjvt8QvRyMKu6sxgq1vtnRHH4/view?usp=sharing"
            target="_blank"
            rel="noreferrer"
          >
            <Layers size={18} className={styles.manualIcon} />
            <div>
              <h3 className={styles.manualTitle}>Demonstration & handover recording</h3>
              <p className={styles.manualDescription}>
                Audio recording of the platform walkthrough and handover session, recorded
                29-07-2026.
              </p>
            </div>
          </a>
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
