export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-4540" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-454-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.motorcyclesalerepairops" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic4540" as const;
export const ONTOLOGY_DISPLAY_NAME = "Community Motorcycle Sale & Repair Operations" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 4540 covering motorcycle dealership and workshop operations including sales, repair orders, parts inventory, technician scheduling, and safety-concern tracking." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/motorcycle-sale-repair-ops-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "RepairOrder": "entityId",
  "Technician": "entityId",
  "PartsInventoryItem": "entityId",
  "SafetyConcern": "entityId",
  "SalesTransaction": "entityId",
  "ServiceBay": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "create-repair-order": {
    "objectType": "RepairOrder",
    "primaryKey": "entityId"
  },
  "flag-safety-concern": {
    "objectType": "SafetyConcern",
    "primaryKey": "entityId"
  },
  "complete-repair-order": {
    "objectType": "RepairOrder",
    "primaryKey": "entityId"
  },
  "record-parts-restock": {
    "objectType": "PartsInventoryItem",
    "primaryKey": "entityId"
  },
  "log-sales-transaction": {
    "objectType": "SalesTransaction",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
