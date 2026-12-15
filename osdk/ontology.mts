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
  description: "Common governed interface for cloud-itonami/app-itonami-hanrei under ADR-2608130100 and ADR-0093.",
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

export const objHanreiSource = defineObject({
  apiName: "HanreiSource",
  displayName: "判例ソース",
  pluralDisplayName: "判例ソースs",
  description: "A primary source feed for case law, gazette, or statute data, tracked in data/sources.json with observed HTTP status.",
  primaryKeyPropertyApiName: "sourceId",
  titlePropertyApiName: "sourceId",
  implementsInterfaces: interfaceMapping,
  properties: {
    sourceId: str(),
    sourceUrl: str(),
    sourceCategory: str(),
    observedStatus: int(),
    lastVerifiedAt: ts(),
    isActive: bool(),
    runId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCourtTier = defineObject({
  apiName: "CourtTier",
  displayName: "裁判所審級",
  pluralDisplayName: "裁判所審級s",
  description: "A judicial tier in the Japanese court system, from Supreme Court down to Summary Court, used to classify case law records.",
  primaryKeyPropertyApiName: "tierId",
  titlePropertyApiName: "tierId",
  implementsInterfaces: interfaceMapping,
  properties: {
    tierId: str(),
    tierNameJa: str(),
    tierNameRomaji: str(),
    tierRank: int(),
    hasAppellateJurisdiction: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCaseLawRecord = defineObject({
  apiName: "CaseLawRecord",
  displayName: "判例記録",
  pluralDisplayName: "判例記録s",
  description: "An individual case law record extracted from a primary source, linked to a court tier and legal domain.",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "recordId",
  implementsInterfaces: interfaceMapping,
  properties: {
    recordId: str(),
    caseNumber: str(),
    courtTierId: str(),
    legalDomain: str(),
    decisionDate: ts(),
    isPublished: bool(),
    digestHash: str(),
    sourceId: str(),
    tierId: str(),
    publicationId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGazettePublication = defineObject({
  apiName: "GazettePublication",
  displayName: "官報発行",
  pluralDisplayName: "官報発行s",
  description: "A gazette publication event containing official notices, statutes, or regulatory announcements.",
  primaryKeyPropertyApiName: "publicationId",
  titlePropertyApiName: "publicationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    publicationId: str(),
    publicationDate: ts(),
    publicationNumber: str(),
    contentCount: int(),
    isOfficial: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStatuteReference = defineObject({
  apiName: "StatuteReference",
  displayName: "法令参照",
  pluralDisplayName: "法令参照s",
  description: "A reference to a specific statute or legal provision cited within case law or gazette content.",
  primaryKeyPropertyApiName: "referenceId",
  titlePropertyApiName: "referenceId",
  implementsInterfaces: interfaceMapping,
  properties: {
    referenceId: str(),
    statuteNameJa: str(),
    articleNumber: str(),
    revisionDate: ts(),
    isInForce: bool(),
    recordId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVerificationRun = defineObject({
  apiName: "VerificationRun",
  displayName: "検証実行",
  pluralDisplayName: "検証実行s",
  description: "A single execution of the source verification pipeline (tools/verify_sources) against all registered sources.",
  primaryKeyPropertyApiName: "runId",
  titlePropertyApiName: "runId",
  implementsInterfaces: interfaceMapping,
  properties: {
    runId: str(),
    startedAt: ts(),
    completedAt: ts(),
    matchCount: int(),
    driftCount: int(),
    unconfirmedCount: int(),
    isPassing: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSourceFeedsRecord = defineLink({
  apiName: "sourceFeedsRecord",
  one: {
    object: objHanreiSource,
    metadata: {
      apiName: "caseLawRecords",
      displayName: "caseLawRecords",
      pluralDisplayName: "caseLawRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCaseLawRecord,
    metadata: {
      apiName: "sourceFeeds",
      displayName: "sourceFeeds",
      pluralDisplayName: "sourceFeeds",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "sourceId",
});

export const linkTierClassifiesRecord = defineLink({
  apiName: "tierClassifiesRecord",
  one: {
    object: objCourtTier,
    metadata: {
      apiName: "caseLawRecords",
      displayName: "caseLawRecords",
      pluralDisplayName: "caseLawRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCaseLawRecord,
    metadata: {
      apiName: "tierClassifies",
      displayName: "tierClassifies",
      pluralDisplayName: "tierClassifies",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "tierId",
});

export const linkRecordCitesStatute = defineLink({
  apiName: "recordCitesStatute",
  one: {
    object: objCaseLawRecord,
    metadata: {
      apiName: "statuteReferences",
      displayName: "statuteReferences",
      pluralDisplayName: "statuteReferences",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStatuteReference,
    metadata: {
      apiName: "citingRecords",
      displayName: "citingRecords",
      pluralDisplayName: "citingRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "recordId",
});

export const linkPublicationContainsRecord = defineLink({
  apiName: "publicationContainsRecord",
  one: {
    object: objGazettePublication,
    metadata: {
      apiName: "caseLawRecords",
      displayName: "caseLawRecords",
      pluralDisplayName: "caseLawRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCaseLawRecord,
    metadata: {
      apiName: "publicationContains",
      displayName: "publicationContains",
      pluralDisplayName: "publicationContains",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "publicationId",
});

export const linkRunVerifiesSource = defineLink({
  apiName: "runVerifiesSource",
  one: {
    object: objVerificationRun,
    metadata: {
      apiName: "verifiedSources",
      displayName: "verifiedSources",
      pluralDisplayName: "verifiedSources",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHanreiSource,
    metadata: {
      apiName: "runVerifies",
      displayName: "runVerifies",
      pluralDisplayName: "runVerifies",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "runId",
});

export const actionRegisterHanreiSource = defineCreateObjectAction({
  objectType: objHanreiSource,
  apiName: "register-hanrei-source",
  displayName: "判例ソース登録",
  description: "Register a new primary source feed into the hanrei source catalog with initial verification status.",
  status: "active",
  parameterConfiguration: {
    sourceId: reqStr(),
    sourceUrl: reqStr(),
    sourceCategory: reqStr(),
    observedStatus: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunSourceVerification = defineCreateObjectAction({
  objectType: objVerificationRun,
  apiName: "run-source-verification",
  displayName: "ソース検証実行",
  description: "Trigger a full re-verification of all registered sources against their observed URLs, producing a new VerificationRun.",
  status: "active",
  parameterConfiguration: {
    runId: reqStr(),
    startedAt: reqTs(),
    completedAt: reqTs(),
    matchCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIngestCaseLawRecord = defineCreateObjectAction({
  objectType: objCaseLawRecord,
  apiName: "ingest-case-law-record",
  displayName: "判例記録取込",
  description: "Ingest a new case law record from a verified source, computing the digest hash and linking to the issuing court tier.",
  status: "active",
  parameterConfiguration: {
    recordId: reqStr(),
    caseNumber: reqStr(),
    courtTierId: reqStr(),
    legalDomain: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPromoteToGazette = defineCreateObjectAction({
  objectType: objGazettePublication,
  apiName: "promote-to-gazette",
  displayName: "官報発行昇格",
  description: "Create a new gazette publication event and associate eligible case law records with it.",
  status: "active",
  parameterConfiguration: {
    publicationId: reqStr(),
    publicationDate: reqTs(),
    publicationNumber: reqStr(),
    contentCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagStatuteRevision = defineCreateObjectAction({
  objectType: objStatuteReference,
  apiName: "flag-statute-revision",
  displayName: "法令改正登録",
  description: "Record a new revision date for a statute reference and update its in-force status.",
  status: "active",
  parameterConfiguration: {
    referenceId: reqStr(),
    statuteNameJa: reqStr(),
    articleNumber: reqStr(),
    revisionDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
