import { contractsData } from "@/lib/contracts-data";

export type ContractRecord = {
  pe: boolean;
  season: string | null;
  eggType: string;
  eggImg: string | null;
  contractName: string;
  contractId: string;
  lastSeenDate: string;
  lastExpireDate: string;
  predictedDate: string;
  newOrUltra: string | null;
  predictedUltra: string | null;
  contractSize: number;
  description: string;
};

const contracts = [...contractsData] as ContractRecord[];

export const collectibleEggTypes = [
  "CarbonFiber",
  "Chocolate",
  "Easter",
  "Firework",
  "FlameRetardant",
  "Lithium",
  "Pumpkin",
  "Silicon",
  "Waterballoon",
  "Wood"
] as const;

const seasonalPanels = [
  ["W2025", "Winter 2025"],
  ["Sp2025", "Spring 2025"],
  ["S2025", "Summer 2025"],
  ["F2025", "Fall 2025"],
  ["W2026", "Winter 2026"]
] as const;

function byPredictedDate(a: ContractRecord, b: ContractRecord) {
  return a.predictedDate.localeCompare(b.predictedDate);
}

export function getHeroContracts() {
  const ordered = contracts.slice().sort(byPredictedDate);

  return {
    nextNonPe: ordered.find((contract) => !contract.predictedUltra) ?? ordered[0],
    nextPe: ordered.find((contract) => contract.predictedUltra === "NO") ?? ordered[0],
    nextUltraPe: ordered.find((contract) => contract.predictedUltra === "YES") ?? ordered[0]
  };
}

export function getUpcomingCollectibles() {
  const entries = collectibleEggTypes.map((eggType) => {
    const contract = contracts
      .filter((row) => row.eggType === eggType)
      .sort(byPredictedDate)[0];

    return [eggType, contract] as const;
  });

  return new Map(entries.filter((entry): entry is readonly [string, ContractRecord] => Boolean(entry[1])));
}

export function getSeasonalSpotlights(): Array<{ seasonLabel: string; contract: ContractRecord }> {
  const results: Array<{ seasonLabel: string; contract: ContractRecord }> = [];

  for (const [seasonCode, seasonLabel] of seasonalPanels) {
    const contract = contracts
      .filter((row) => row.season === seasonCode)
      .sort(byPredictedDate)[0];

    if (contract) {
      results.push({ seasonLabel, contract });
    }
  }

  return results;
}

export function formatDisplayDate(dateString: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC"
  }).format(new Date(`${dateString}T00:00:00Z`));
}
