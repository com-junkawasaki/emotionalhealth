export const REPO_FULL_NAME = "com-junkawasaki/emotionalhealth" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.com-junkawasaki-emotionalhealth-v1" as const;
export const ONTOLOGY_NAMESPACE = "com.junkawasaki.emotionalhealth" as const;
export const ONTOLOGY_API_NAME = "comJunkawasakiEmotionalhealth" as const;
export const ONTOLOGY_DISPLAY_NAME = "Emotional Health Ontology" as const;
export const ONTOLOGY_SUMMARY = "An ontology for tracking emotional well-being indicators, mood states, coping strategies, and support interactions within a mental health awareness platform." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "emotionalHealthToRepositoryAnchor",
    "fromObject": "EmotionalState",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "emotionalHealthToCanonicalParent",
    "fromObject": "EmotionalState",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 0 as const;
export const SDK_PACKAGE_NAME = "@itonami/emotional-health-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "EmotionalState": "entityId",
  "CopingStrategy": "entityId",
  "SupportSession": "entityId",
  "WellbeingIndicator": "entityId",
  "EmotionalResource": "entityId",
  "MoodPattern": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "record-emotional-state": {
    "objectType": "EmotionalState",
    "primaryKey": "entityId"
  },
  "flag-for-review": {
    "objectType": "EmotionalState",
    "primaryKey": "entityId"
  },
  "update-indicator-value": {
    "objectType": "WellbeingIndicator",
    "primaryKey": "entityId"
  },
  "log-support-session": {
    "objectType": "SupportSession",
    "primaryKey": "entityId"
  },
  "activate-coping-strategy": {
    "objectType": "CopingStrategy",
    "primaryKey": "entityId"
  },
  "detect-mood-pattern": {
    "objectType": "MoodPattern",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
