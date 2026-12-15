import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-4782 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objStallPitch = defineObject({
  apiName: "StallPitch",
  displayName: "Stall Pitch",
  pluralDisplayName: "Stall Pitchs",
  description: "A temporary or itinerant market-stall location where textiles, clothing or footwear are sold.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    pitchCode: str(),
    marketZone: str(),
    capacityUnits: int(),
    isActive: bool(),
    lastInspectedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTextileInventoryItem = defineObject({
  apiName: "TextileInventoryItem",
  displayName: "Textile Inventory Item",
  pluralDisplayName: "Textile Inventory Items",
  description: "A finished textile, garment or footwear article tracked in stall inventory.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    skuCode: str(),
    category: str(),
    unitPrice: dbl(),
    quantityOnHand: int(),
    restockThreshold: int(),
    lastCountedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupplyOrder = defineObject({
  apiName: "SupplyOrder",
  displayName: "Supply Order",
  pluralDisplayName: "Supply Orders",
  description: "A purchase order placed with a registered vendor for textile, clothing or footwear goods.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    orderCode: str(),
    vendorName: str(),
    totalAmount: dbl(),
    status: str(),
    placedAt: ts(),
    expectedDeliveryAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVendorRegistryEntry = defineObject({
  apiName: "VendorRegistryEntry",
  displayName: "Vendor Registry Entry",
  pluralDisplayName: "Vendor Registry Entrys",
  description: "A registered supplier of textiles, clothing or footwear goods for stall-market vending.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    vendorCode: str(),
    contactName: str(),
    reliabilityScore: dbl(),
    isCertified: bool(),
    registeredAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objQualityConcernFlag = defineObject({
  apiName: "QualityConcernFlag",
  displayName: "Quality Concern Flag",
  pluralDisplayName: "Quality Concern Flags",
  description: "A flagged issue related to product quality, safety or compliance at a stall pitch.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    flagCode: str(),
    severity: str(),
    description: str(),
    isResolved: bool(),
    raisedAt: ts(),
    resolvedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStallStaffingAssignment = defineObject({
  apiName: "StallStaffingAssignment",
  displayName: "Stall Staffing Assignment",
  pluralDisplayName: "Stall Staffing Assignments",
  description: "An assignment of a staff member to a stall pitch for a specific operating period.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    staffName: str(),
    role: str(),
    shiftStart: ts(),
    shiftEnd: ts(),
    isOnDuty: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkStallPitchHasInventoryItem = defineLink({
  apiName: "stallPitchHasInventoryItem",
  one: {
    object: objStallPitch,
    metadata: {
      apiName: "inventoryItems",
      displayName: "inventoryItems",
      pluralDisplayName: "inventoryItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTextileInventoryItem,
    metadata: {
      apiName: "stallPitch",
      displayName: "stallPitch",
      pluralDisplayName: "stallPitch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSupplyOrderFulfilledByVendor = defineLink({
  apiName: "supplyOrderFulfilledByVendor",
  one: {
    object: objSupplyOrder,
    metadata: {
      apiName: "fulfilledOrders",
      displayName: "fulfilledOrders",
      pluralDisplayName: "fulfilledOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVendorRegistryEntry,
    metadata: {
      apiName: "vendor",
      displayName: "vendor",
      pluralDisplayName: "vendor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkStallPitchHasQualityConcern = defineLink({
  apiName: "stallPitchHasQualityConcern",
  one: {
    object: objStallPitch,
    metadata: {
      apiName: "qualityConcerns",
      displayName: "qualityConcerns",
      pluralDisplayName: "qualityConcerns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objQualityConcernFlag,
    metadata: {
      apiName: "stallPitch",
      displayName: "stallPitch",
      pluralDisplayName: "stallPitch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkStallPitchHasStaffingAssignment = defineLink({
  apiName: "stallPitchHasStaffingAssignment",
  one: {
    object: objStallPitch,
    metadata: {
      apiName: "staffingAssignments",
      displayName: "staffingAssignments",
      pluralDisplayName: "staffingAssignments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStallStaffingAssignment,
    metadata: {
      apiName: "stallPitch",
      displayName: "stallPitch",
      pluralDisplayName: "stallPitch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSupplyOrderIncludesInventoryItem = defineLink({
  apiName: "supplyOrderIncludesInventoryItem",
  one: {
    object: objSupplyOrder,
    metadata: {
      apiName: "orderedItems",
      displayName: "orderedItems",
      pluralDisplayName: "orderedItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTextileInventoryItem,
    metadata: {
      apiName: "supplyOrder",
      displayName: "supplyOrder",
      pluralDisplayName: "supplyOrder",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterStallPitch = defineCreateObjectAction({
  objectType: objStallPitch,
  apiName: "register-stall-pitch",
  displayName: "Register Stall Pitch",
  description: "Create a new stall pitch record with location, capacity and inspection metadata.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    pitchCode: reqStr(),
    marketZone: reqStr(),
    capacityUnits: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateInventoryCount = defineCreateObjectAction({
  objectType: objTextileInventoryItem,
  apiName: "update-inventory-count",
  displayName: "Update Inventory Count",
  description: "Record a physical stock count update for a textile, clothing or footwear item.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    skuCode: reqStr(),
    category: reqStr(),
    unitPrice: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPlaceSupplyOrder = defineCreateObjectAction({
  objectType: objSupplyOrder,
  apiName: "place-supply-order",
  displayName: "Place Supply Order",
  description: "Create a new supply order linked to a registered vendor for goods replenishment.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    orderCode: reqStr(),
    vendorName: reqStr(),
    totalAmount: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRaiseQualityConcern = defineCreateObjectAction({
  objectType: objQualityConcernFlag,
  apiName: "raise-quality-concern",
  displayName: "Raise Quality Concern",
  description: "Flag a quality, safety or compliance issue observed at a stall pitch.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    flagCode: reqStr(),
    severity: reqStr(),
    description: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAssignStallStaffing = defineCreateObjectAction({
  objectType: objStallStaffingAssignment,
  apiName: "assign-stall-staffing",
  displayName: "Assign Stall Staffing",
  description: "Assign a staff member to a stall pitch for a defined shift period.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    staffName: reqStr(),
    role: reqStr(),
    shiftStart: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionResolveQualityConcern = defineCreateObjectAction({
  objectType: objQualityConcernFlag,
  apiName: "resolve-quality-concern",
  displayName: "Resolve Quality Concern",
  description: "Mark a previously raised quality concern as resolved with resolution metadata.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    flagCode: reqStr(),
    severity: reqStr(),
    description: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
