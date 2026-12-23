import {
  getAllOfficers,
  getOfficersByCommission,
  getOfficersByPositions,
  getOfficersByLastnames,
} from "@/backend/repositories/officerRepo";
import { getCommissionByInitials } from "@/backend/repositories/commissionRepo";
import { OfficerModel } from "@/backend/models/officerModel";

/**
 * CONTROLLERS *control* how data is handled after it’s retrieved by the repository.
 * This layer handles logic like filtering, combining, or validating data
 * before it's sent to the UI or another process.
 */

const EXECOM_ORDER = [
  "President",
  "Vice President",
  "Secretary General",
  "Treasurer General",
  "Executive Auditor",
  "Cabinet Secretary",
  "Solicitor General",
];

const LEGISLATIVE_LEADERSHIP = [
  "House Speaker",
  "Speaker pro Tempore",
  "Legislative Secretary",
  "Asst. Legislative Secretary",
];

const JUDICIARY_ORDER = [
  "Chief Justice",
  "Associate Justice",
  "Puisne Justice",
];

function rankInOrder(value: string | null | undefined, order: string[]): number {
  const idx = order.indexOf(value ?? "");
  return idx === -1 ? Number.MAX_SAFE_INTEGER : idx;
}

/**
 * Retrieves all active officers and groups/sorts them by branch and commission hierarchy
 * while ensuring every active officer is included.
 */
export async function fetchAllOfficers() {
  const allOfficers = await getAllOfficers();
  const seen = new Set<string>();
  const orderedOfficers: OfficerModel[] = [];

  const pushUnique = (list: OfficerModel[]) => {
    for (const officer of list) {
      if (!seen.has(officer.id)) {
        seen.add(officer.id);
        orderedOfficers.push(officer);
      }
    }
  };

  // 1. Executive Committee
  pushUnique(
    allOfficers
      .filter((o) => o.commission?.initials === "EXECOM")
      .sort((a, b) => rankInOrder(a.position, EXECOM_ORDER) - rankInOrder(b.position, EXECOM_ORDER))
  );

  // 2. Legislative Core
  pushUnique(
    allOfficers
      .filter((o) => o.commission?.initials === "LEGISCORE")
      .sort(
        (a, b) =>
          rankInOrder(a.position, LEGISLATIVE_LEADERSHIP) -
          rankInOrder(b.position, LEGISLATIVE_LEADERSHIP)
      )
  );

  // 3. Legislative Committees (grouped alphabetically by committee initials, preserving hierarchy order)
  pushUnique(
    allOfficers
      .filter(
        (o) =>
          o.commission?.type === "LEGISLATIVE COMMITTEE" &&
          o.commission?.initials !== "LEGISCORE"
      )
      .sort((a, b) => (a.commission?.initials ?? "").localeCompare(b.commission?.initials ?? ""))
  );

  // 4. Student Supreme Court
  pushUnique(
    allOfficers
      .filter((o) => o.commission?.type === "SUPREME COURT")
      .sort(
        (a, b) =>
          rankInOrder(a.position, JUDICIARY_ORDER) - rankInOrder(b.position, JUDICIARY_ORDER)
      )
  );

  // 5. Cabinet-Level Commissions (grouped alphabetically by commission initials)
  pushUnique(
    allOfficers
      .filter((o) => o.commission?.type === "CABINET-LEVEL COMMISSION")
      .sort((a, b) => (a.commission?.initials ?? "").localeCompare(b.commission?.initials ?? ""))
  );

  // 6. Constitutional Commissions (grouped alphabetically by commission initials)
  pushUnique(
    allOfficers
      .filter((o) => o.commission?.type === "CONSTITUTIONAL COMMISSION")
      .sort((a, b) => (a.commission?.initials ?? "").localeCompare(b.commission?.initials ?? ""))
  );

  // 7. Safety net: include any remaining active officers
  pushUnique(allOfficers);

  return orderedOfficers;
}

/**
 * Retrieves and sorts officers belonging to a specific commission by its ID.
 */
export async function fetchOfficersByCommissionId(
  commissionId: string,
  order: string[] = []
) {
  const all = await getOfficersByCommission(commissionId);
  if (order.length === 0) return all;
  return all.sort((a, b) => rankInOrder(a.position, order) - rankInOrder(b.position, order));
}

/**
 * Retrieves and sorts officers belonging to a specific commission by its initials.
 */
export async function fetchOfficersByCommission(
  commissionInitials: string,
  order: string[] = []
) {
  const commission = await getCommissionByInitials(commissionInitials);
  if (!commission) {
    throw new Error(`Commission with initials '${commissionInitials}' not found`);
  }
  return await fetchOfficersByCommissionId(commission.id, order);
}

/**
 * Retrieves and sorts the Executive Committee (EXECOM) officers in a predefined order.
 */
export async function fetchExecomOfficers() {
  return await fetchOfficersByCommission("EXECOM", EXECOM_ORDER);
}

export async function fetchLegislativeOfficers() {
  const positions = [
    "ARCH Representative", "CHE Representative", "CE Representative", "CASE Representative",
    "CCJ Representative", "CMBA Representative", "CNAHS Representative", "CPE Representative",
    "CS Representative", "EE Representative", "ECE Representative", "IE Representative",
    "IT Representative", "ME Representative", "EM Representative",
    ...LEGISLATIVE_LEADERSHIP,
  ];

  const officers = await getOfficersByPositions(positions);
  return officers.sort(
    (a, b) =>
      rankInOrder(a.position, positions) - rankInOrder(b.position, positions) ||
      (a.lastname ?? "").localeCompare(b.lastname ?? "")
  );
}

export async function fetchOfficersByLastnames(lastnames: string[]) {
  return await getOfficersByLastnames(lastnames);
}
