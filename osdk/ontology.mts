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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-4540 under ADR-2608130100 and ADR-0093.",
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

export const objRepairOrder = defineObject({
  apiName: "RepairOrder",
  displayName: "Repair Order",
  pluralDisplayName: "Repair Orders",
  description: "A service order for motorcycle repair or maintenance work booked at the workshop.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    orderId: str(),
    customerName: str(),
    motorcycleVin: str(),
    scheduledDate: ts(),
    estimatedCost: dbl(),
    completed: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTechnician = defineObject({
  apiName: "Technician",
  displayName: "Technician",
  pluralDisplayName: "Technicians",
  description: "A qualified motorcycle mechanic or technician assigned to perform service work.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    technicianId: str(),
    fullName: str(),
    certificationLevel: str(),
    active: bool(),
    hireDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPartsInventoryItem = defineObject({
  apiName: "PartsInventoryItem",
  displayName: "Parts Inventory Item",
  pluralDisplayName: "Parts Inventory Items",
  description: "A motorcycle part or accessory tracked in the workshop inventory system.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    partNumber: str(),
    description: str(),
    quantityOnHand: int(),
    unitPrice: dbl(),
    lastRestocked: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyConcern = defineObject({
  apiName: "SafetyConcern",
  displayName: "Safety Concern",
  pluralDisplayName: "Safety Concerns",
  description: "A flagged safety issue identified during inspection or repair that requires attention before the motorcycle can be returned.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    concernId: str(),
    severity: str(),
    reportedBy: str(),
    reportedAt: ts(),
    resolved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSalesTransaction = defineObject({
  apiName: "SalesTransaction",
  displayName: "Sales Transaction",
  pluralDisplayName: "Sales Transactions",
  description: "A record of a motorcycle or parts sale completed at the dealership.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    transactionId: str(),
    buyerName: str(),
    saleAmount: dbl(),
    saleDate: ts(),
    paymentMethod: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objServiceBay = defineObject({
  apiName: "ServiceBay",
  displayName: "Service Bay",
  pluralDisplayName: "Service Bays",
  description: "A physical bay or workstation in the workshop where motorcycle service is performed.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    bayId: str(),
    bayLabel: str(),
    capacity: int(),
    currentlyOccupied: bool(),
    lastInspection: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkRepairOrderAssignedToTechnician = defineLink({
  apiName: "repairOrderAssignedToTechnician",
  one: {
    object: objRepairOrder,
    metadata: {
      apiName: "technician",
      displayName: "technician",
      pluralDisplayName: "technician",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTechnician,
    metadata: {
      apiName: "assignedOrders",
      displayName: "assignedOrders",
      pluralDisplayName: "assignedOrders",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRepairOrderUsesParts = defineLink({
  apiName: "repairOrderUsesParts",
  one: {
    object: objRepairOrder,
    metadata: {
      apiName: "repairOrder",
      displayName: "repairOrder",
      pluralDisplayName: "repairOrder",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPartsInventoryItem,
    metadata: {
      apiName: "consumedParts",
      displayName: "consumedParts",
      pluralDisplayName: "consumedParts",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSafetyConcernLinkedToRepairOrder = defineLink({
  apiName: "safetyConcernLinkedToRepairOrder",
  one: {
    object: objSafetyConcern,
    metadata: {
      apiName: "repairOrder",
      displayName: "repairOrder",
      pluralDisplayName: "repairOrder",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRepairOrder,
    metadata: {
      apiName: "concerns",
      displayName: "concerns",
      pluralDisplayName: "concerns",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkServiceBayHostsRepairOrder = defineLink({
  apiName: "serviceBayHostsRepairOrder",
  one: {
    object: objServiceBay,
    metadata: {
      apiName: "serviceBay",
      displayName: "serviceBay",
      pluralDisplayName: "serviceBay",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRepairOrder,
    metadata: {
      apiName: "activeOrders",
      displayName: "activeOrders",
      pluralDisplayName: "activeOrders",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSalesTransactionIncludesParts = defineLink({
  apiName: "salesTransactionIncludesParts",
  one: {
    object: objSalesTransaction,
    metadata: {
      apiName: "salesTransaction",
      displayName: "salesTransaction",
      pluralDisplayName: "salesTransaction",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPartsInventoryItem,
    metadata: {
      apiName: "soldParts",
      displayName: "soldParts",
      pluralDisplayName: "soldParts",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionCreateRepairOrder = defineCreateObjectAction({
  objectType: objRepairOrder,
  apiName: "create-repair-order",
  displayName: "Create Repair Order",
  description: "Creates a new repair order for a motorcycle service request, assigning a scheduled date and estimated cost.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    orderId: reqStr(),
    customerName: reqStr(),
    motorcycleVin: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagSafetyConcern = defineCreateObjectAction({
  objectType: objSafetyConcern,
  apiName: "flag-safety-concern",
  displayName: "Flag Safety Concern",
  description: "Records a new safety concern identified during inspection or repair, blocking finalization until resolved.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    concernId: reqStr(),
    severity: reqStr(),
    reportedBy: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompleteRepairOrder = defineCreateObjectAction({
  objectType: objRepairOrder,
  apiName: "complete-repair-order",
  displayName: "Complete Repair Order",
  description: "Marks a repair order as completed and triggers parts consumption logging.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    orderId: reqStr(),
    customerName: reqStr(),
    motorcycleVin: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordPartsRestock = defineCreateObjectAction({
  objectType: objPartsInventoryItem,
  apiName: "record-parts-restock",
  displayName: "Record Parts Restock",
  description: "Updates the inventory quantity and last-restocked timestamp for a parts item.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    partNumber: reqStr(),
    description: reqStr(),
    quantityOnHand: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogSalesTransaction = defineCreateObjectAction({
  objectType: objSalesTransaction,
  apiName: "log-sales-transaction",
  displayName: "Log Sales Transaction",
  description: "Records a completed motorcycle or parts sale with buyer details and payment information.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    transactionId: reqStr(),
    buyerName: reqStr(),
    saleAmount: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
