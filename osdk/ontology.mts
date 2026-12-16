import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objEmotionalState = defineObject({
  apiName: "EmotionalState",
  displayName: "Emotional State",
  pluralDisplayName: "Emotional States",
  description: "Represents a recorded emotional state or mood snapshot for an individual.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    moodLevel: int(),
    energyLevel: int(),
    stressLevel: int(),
    recordedAt: ts(),
    isFlaggedForReview: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCopingStrategy = defineObject({
  apiName: "CopingStrategy",
  displayName: "Coping Strategy",
  pluralDisplayName: "Coping Strategys",
  description: "A cataloged coping technique or strategy used to manage emotional distress.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    strategyName: str(),
    strategyCategory: str(),
    effectivenessScore: dbl(),
    usageCount: int(),
    isActive: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupportSession = defineObject({
  apiName: "SupportSession",
  displayName: "Support Session",
  pluralDisplayName: "Support Sessions",
  description: "A logged session of emotional support or check-in interaction.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sessionType: str(),
    durationMinutes: int(),
    startedAt: ts(),
    endedAt: ts(),
    satisfactionRating: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWellbeingIndicator = defineObject({
  apiName: "WellbeingIndicator",
  displayName: "Wellbeing Indicator",
  pluralDisplayName: "Wellbeing Indicators",
  description: "A measurable metric tracking overall emotional health trends over time.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    indicatorName: str(),
    currentValue: dbl(),
    targetValue: dbl(),
    trendDirection: str(),
    lastUpdated: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEmotionalResource = defineObject({
  apiName: "EmotionalResource",
  displayName: "Emotional Resource",
  pluralDisplayName: "Emotional Resources",
  description: "A curated resource or content item for emotional health education and self-care.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    resourceTitle: str(),
    resourceType: str(),
    difficultyLevel: int(),
    isPublished: bool(),
    publishedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMoodPattern = defineObject({
  apiName: "MoodPattern",
  displayName: "Mood Pattern",
  pluralDisplayName: "Mood Patterns",
  description: "An identified recurring emotional pattern derived from aggregated emotional state data.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    patternLabel: str(),
    frequencyPerWeek: int(),
    averageIntensity: dbl(),
    detectedAt: ts(),
    isUnderMonitoring: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkHasEmotionalState = defineLink({
  apiName: "hasEmotionalState",
  one: {
    object: objWellbeingIndicator,
    metadata: {
      apiName: "emotionalStates",
      displayName: "emotionalStates",
      pluralDisplayName: "emotionalStates",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEmotionalState,
    metadata: {
      apiName: "wellbeingIndicator",
      displayName: "wellbeingIndicator",
      pluralDisplayName: "wellbeingIndicator",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAppliesCopingStrategy = defineLink({
  apiName: "appliesCopingStrategy",
  one: {
    object: objEmotionalState,
    metadata: {
      apiName: "appliedStrategies",
      displayName: "appliedStrategies",
      pluralDisplayName: "appliedStrategies",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCopingStrategy,
    metadata: {
      apiName: "emotionalState",
      displayName: "emotionalState",
      pluralDisplayName: "emotionalState",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkParticipatedInSession = defineLink({
  apiName: "participatedInSession",
  one: {
    object: objCopingStrategy,
    metadata: {
      apiName: "sessions",
      displayName: "sessions",
      pluralDisplayName: "sessions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSupportSession,
    metadata: {
      apiName: "copingStrategy",
      displayName: "copingStrategy",
      pluralDisplayName: "copingStrategy",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkReferencesResource = defineLink({
  apiName: "referencesResource",
  one: {
    object: objSupportSession,
    metadata: {
      apiName: "referencedResources",
      displayName: "referencedResources",
      pluralDisplayName: "referencedResources",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEmotionalResource,
    metadata: {
      apiName: "supportSession",
      displayName: "supportSession",
      pluralDisplayName: "supportSession",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkExhibitsPattern = defineLink({
  apiName: "exhibitsPattern",
  one: {
    object: objEmotionalState,
    metadata: {
      apiName: "moodPatterns",
      displayName: "moodPatterns",
      pluralDisplayName: "moodPatterns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMoodPattern,
    metadata: {
      apiName: "emotionalState",
      displayName: "emotionalState",
      pluralDisplayName: "emotionalState",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "emotionalHealthToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "emotionalHealthGovernedRecords",
      displayName: "emotionalHealthGovernedRecords",
      pluralDisplayName: "emotionalHealthGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEmotionalState,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "emotionalHealthToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "emotionalHealthDomainItems",
      displayName: "emotionalHealthDomainItems",
      pluralDisplayName: "emotionalHealthDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEmotionalState,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRecordEmotionalState = defineCreateObjectAction({
  objectType: objEmotionalState,
  apiName: "record-emotional-state",
  displayName: "Record Emotional State",
  description: "Creates a new emotional state record with mood, energy, and stress ratings.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    moodLevel: reqInt(),
    energyLevel: reqInt(),
    stressLevel: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagForReview = defineCreateObjectAction({
  objectType: objEmotionalState,
  apiName: "flag-for-review",
  displayName: "Flag for Review",
  description: "Marks an emotional state record as requiring follow-up attention.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    moodLevel: reqInt(),
    energyLevel: reqInt(),
    stressLevel: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateIndicatorValue = defineCreateObjectAction({
  objectType: objWellbeingIndicator,
  apiName: "update-indicator-value",
  displayName: "Update Indicator Value",
  description: "Updates the current value and trend direction of a wellbeing indicator.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    indicatorName: reqStr(),
    currentValue: reqDbl(),
    targetValue: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogSupportSession = defineCreateObjectAction({
  objectType: objSupportSession,
  apiName: "log-support-session",
  displayName: "Log Support Session",
  description: "Records a new support session with type, duration, and satisfaction rating.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sessionType: reqStr(),
    durationMinutes: reqInt(),
    startedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateCopingStrategy = defineCreateObjectAction({
  objectType: objCopingStrategy,
  apiName: "activate-coping-strategy",
  displayName: "Activate Coping Strategy",
  description: "Enables a coping strategy in the active catalog for use.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    strategyName: reqStr(),
    strategyCategory: reqStr(),
    effectivenessScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDetectMoodPattern = defineCreateObjectAction({
  objectType: objMoodPattern,
  apiName: "detect-mood-pattern",
  displayName: "Detect Mood Pattern",
  description: "Creates or updates a mood pattern based on aggregated emotional state data.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    patternLabel: reqStr(),
    frequencyPerWeek: reqInt(),
    averageIntensity: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
