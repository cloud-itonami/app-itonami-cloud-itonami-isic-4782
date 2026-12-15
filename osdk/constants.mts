export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-4782" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-478-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.stallmarketvendingops" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic4782" as const;
export const ONTOLOGY_DISPLAY_NAME = "Stall Market Vending Operations" as const;
export const ONTOLOGY_SUMMARY = "Ontology for market-stall textile, clothing and footwear vending operations covering stall placement, inventory tracking, supply coordination and quality governance." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/stall-market-vending-ops-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "StallPitch": "entityId",
  "TextileInventoryItem": "entityId",
  "SupplyOrder": "entityId",
  "VendorRegistryEntry": "entityId",
  "QualityConcernFlag": "entityId",
  "StallStaffingAssignment": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-stall-pitch": {
    "objectType": "StallPitch",
    "primaryKey": "entityId"
  },
  "update-inventory-count": {
    "objectType": "TextileInventoryItem",
    "primaryKey": "entityId"
  },
  "place-supply-order": {
    "objectType": "SupplyOrder",
    "primaryKey": "entityId"
  },
  "raise-quality-concern": {
    "objectType": "QualityConcernFlag",
    "primaryKey": "entityId"
  },
  "assign-stall-staffing": {
    "objectType": "StallStaffingAssignment",
    "primaryKey": "entityId"
  },
  "resolve-quality-concern": {
    "objectType": "QualityConcernFlag",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
