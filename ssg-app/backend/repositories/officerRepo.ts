import { supabase } from "@/lib/supabase";
import { OfficerModel } from "@/backend/models/officerModel";
import { CommissionModel } from "@/backend/models/commissionModel";

/**
 * REPOSITORIES directly talk to the database.
 * They are responsible for querying tables, inserting, updating, or deleting data.
 * This layer should not contain business logic — just pure data access.
 */

export const CURRENT_ADMINISTRATION = "42nd";

interface OfficerRow {
  id: string;
  firstname: string;
  lastname: string;
  position: string;
  photo: string;
  commission?: CommissionModel | CommissionModel[] | null;
}

function mapOfficerRow(officer: OfficerRow): OfficerModel {
  const commission = (Array.isArray(officer.commission)
    ? officer.commission[0]
    : officer.commission) as CommissionModel;

  return {
    id: officer.id,
    firstname: officer.firstname,
    lastname: officer.lastname,
    position: officer.position,
    photo: officer.photo,
    commission,
  };
}

const OFFICER_SELECT = `
  id,
  firstname,
  lastname,
  position,
  photo,
  commission_id,
  commission:commission_id (
    id,
    name,
    initials,
    photo,
    type,
    brief_description,
    full_description
  )
`;

export async function getAllOfficers(): Promise<OfficerModel[]> {
  const { data, error } = await supabase
    .from("officers")
    .select(OFFICER_SELECT)
    .eq("administration", CURRENT_ADMINISTRATION)
    .order("created_at", { ascending: true });

  if (error) throw new Error(error.message);

  return (data || []).map(mapOfficerRow);
}

export async function getOfficersByCommission(commissionId: string): Promise<OfficerModel[]> {
  const { data, error } = await supabase
    .from("officers")
    .select(OFFICER_SELECT)
    .eq("administration", CURRENT_ADMINISTRATION)
    .eq("commission_id", commissionId)
    .order("created_at", { ascending: true });

  if (error) throw new Error(error.message);

  return (data || []).map(mapOfficerRow);
}

export async function getOfficersByPosition(position: string): Promise<OfficerModel[]> {
  const { data, error } = await supabase
    .from("officers")
    .select(OFFICER_SELECT)
    .eq("administration", CURRENT_ADMINISTRATION)
    .eq("position", position)
    .order("created_at", { ascending: true });

  if (error) {
    throw new Error(error.message);
  }

  return (data || []).map(mapOfficerRow);
}

// Get officer by id (unfiltered so historical resolution/EO lookups by ID still work)
export async function getOfficerById(officerId: string): Promise<OfficerModel | null> {
  const { data, error } = await supabase
    .from("officers")
    .select(OFFICER_SELECT)
    .eq("id", officerId)
    .single();

  if (error) {
    return null;
  }

  return mapOfficerRow(data);
}

// Get officers by an array of lastnames (case-sensitive match on stored lastname)
export async function getOfficersByLastnames(lastnames: string[]): Promise<OfficerModel[]> {
  const unique = Array.from(new Set((lastnames || []).filter(Boolean)));
  if (unique.length === 0) return [];

  const { data, error } = await supabase
    .from("officers")
    .select(OFFICER_SELECT)
    .eq("administration", CURRENT_ADMINISTRATION)
    .in("lastname", unique)
    .order("created_at", { ascending: true });

  if (error) throw new Error(error.message);

  return (data || []).map(mapOfficerRow);
}

// Get officers matching any of the provided positions in a single query
export async function getOfficersByPositions(positions: string[]): Promise<OfficerModel[]> {
  const unique = Array.from(new Set((positions || []).filter(Boolean)));
  if (unique.length === 0) return [];

  const { data, error } = await supabase
    .from("officers")
    .select(OFFICER_SELECT)
    .eq("administration", CURRENT_ADMINISTRATION)
    .in("position", unique)
    .order("created_at", { ascending: true });

  if (error) throw new Error(error.message);

  return (data || []).map(mapOfficerRow);
}
