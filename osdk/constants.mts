export const REPO_FULL_NAME = "cloud-itonami/app-itonami-hanrei" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-hanrei-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.hanreicaselawintelligence" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiHanrei" as const;
export const ONTOLOGY_DISPLAY_NAME = "Hanrei Case Law Intelligence Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for tracking Japanese case law, gazette publications, and statute intelligence sources across court tiers, legal domains, and verification pipelines." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/hanrei-case-law-intelligence-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "HanreiSource": "sourceId",
  "CourtTier": "tierId",
  "CaseLawRecord": "recordId",
  "GazettePublication": "publicationId",
  "StatuteReference": "referenceId",
  "VerificationRun": "runId"
} as const;
export const ACTION_BINDINGS = {
  "register-hanrei-source": {
    "objectType": "HanreiSource",
    "primaryKey": "sourceId"
  },
  "run-source-verification": {
    "objectType": "VerificationRun",
    "primaryKey": "runId"
  },
  "ingest-case-law-record": {
    "objectType": "CaseLawRecord",
    "primaryKey": "recordId"
  },
  "promote-to-gazette": {
    "objectType": "GazettePublication",
    "primaryKey": "publicationId"
  },
  "flag-statute-revision": {
    "objectType": "StatuteReference",
    "primaryKey": "referenceId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
