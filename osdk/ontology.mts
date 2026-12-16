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

export const objCaseLawRecord = defineObject({
  apiName: "CaseLawRecord",
  displayName: "Case Law Record",
  pluralDisplayName: "Case Law Records",
  description: "A single judicial decision ingested from one of the six court collections on courts.go.jp.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    courtCollection: str(),
    caseNumber: str(),
    judgmentDate: ts(),
    ingestionTimestamp: ts(),
    sourceUrl: str(),
    isVerified: bool(),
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

export const objCourtTier = defineObject({
  apiName: "CourtTier",
  displayName: "Court Tier",
  pluralDisplayName: "Court Tiers",
  description: "A hierarchical court level within the Japanese judiciary, used to classify case law records.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    tierName: str(),
    tierRank: int(),
    isActive: bool(),
    jurisdictionScope: str(),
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

export const objGazettePublication = defineObject({
  apiName: "GazettePublication",
  displayName: "Gazette Publication",
  pluralDisplayName: "Gazette Publications",
  description: "A formal publication event in the kanpou (official gazette) or court gazette, promoting verified case law records.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    publicationDate: ts(),
    publicationNumber: str(),
    isPublished: bool(),
    recordCount: int(),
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

export const objHanreiSource = defineObject({
  apiName: "HanreiSource",
  displayName: "Hanrei Source",
  pluralDisplayName: "Hanrei Sources",
  description: "A primary source catalog entry tracking a URL on courts.go.jp with observed HTTP status and content digest.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceUrl: str(),
    observedStatus: int(),
    contentDigest: str(),
    lastVerifiedAt: ts(),
    isReachable: bool(),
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

export const objStatuteReference = defineObject({
  apiName: "StatuteReference",
  displayName: "Statute Reference",
  pluralDisplayName: "Statute References",
  description: "A reference to a Japanese statute or law cited within case law records, enabling cross-referencing between decisions and legislation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    statuteName: str(),
    articleNumber: str(),
    revisionDate: ts(),
    isCurrentVersion: bool(),
    citationCount: int(),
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

export const objVerificationRun = defineObject({
  apiName: "VerificationRun",
  displayName: "Verification Run",
  pluralDisplayName: "Verification Runs",
  description: "A single execution of the source verification pipeline, tracking outcomes across all registered hanrei sources.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    startedAt: ts(),
    completedAt: ts(),
    matchCount: int(),
    diffCount: int(),
    unconfirmedCount: int(),
    isPassing: bool(),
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

export const linkCaseLawBelongsToCourtTier = defineLink({
  apiName: "caseLawBelongsToCourtTier",
  one: {
    object: objCaseLawRecord,
    metadata: {
      apiName: "caseLawRecords",
      displayName: "caseLawRecords",
      pluralDisplayName: "caseLawRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCourtTier,
    metadata: {
      apiName: "courtTier",
      displayName: "courtTier",
      pluralDisplayName: "courtTier",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGazetteIncludesCaseLaw = defineLink({
  apiName: "gazetteIncludesCaseLaw",
  one: {
    object: objGazettePublication,
    metadata: {
      apiName: "includedRecords",
      displayName: "includedRecords",
      pluralDisplayName: "includedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCaseLawRecord,
    metadata: {
      apiName: "gazettePublication",
      displayName: "gazettePublication",
      pluralDisplayName: "gazettePublication",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCaseLawCitesStatute = defineLink({
  apiName: "caseLawCitesStatute",
  one: {
    object: objCaseLawRecord,
    metadata: {
      apiName: "citedStatutes",
      displayName: "citedStatutes",
      pluralDisplayName: "citedStatutes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStatuteReference,
    metadata: {
      apiName: "citingCaseLaw",
      displayName: "citingCaseLaw",
      pluralDisplayName: "citingCaseLaw",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkVerificationRunCoversSource = defineLink({
  apiName: "verificationRunCoversSource",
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
      apiName: "verificationRun",
      displayName: "verificationRun",
      pluralDisplayName: "verificationRun",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkHanreiSourceFeedsCaseLaw = defineLink({
  apiName: "hanreiSourceFeedsCaseLaw",
  one: {
    object: objHanreiSource,
    metadata: {
      apiName: "ingestedRecords",
      displayName: "ingestedRecords",
      pluralDisplayName: "ingestedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCaseLawRecord,
    metadata: {
      apiName: "sourceEntry",
      displayName: "sourceEntry",
      pluralDisplayName: "sourceEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "hanreiCaseLawIntelligenceToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "hanreiCaseLawIntelligenceGovernedRecords",
      displayName: "hanreiCaseLawIntelligenceGovernedRecords",
      pluralDisplayName: "hanreiCaseLawIntelligenceGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCaseLawRecord,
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
  apiName: "hanreiCaseLawIntelligenceToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "hanreiCaseLawIntelligenceDomainItems",
      displayName: "hanreiCaseLawIntelligenceDomainItems",
      pluralDisplayName: "hanreiCaseLawIntelligenceDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCaseLawRecord,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterHanreiSource = defineCreateObjectAction({
  objectType: objHanreiSource,
  apiName: "register-hanrei-source",
  displayName: "Register Hanrei Source",
  description: "Register a new primary source URL from courts.go.jp into the source catalog with initial reachability check.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceUrl: reqStr(),
    observedStatus: reqInt(),
    contentDigest: reqStr(),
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
  displayName: "Ingest Case Law Record",
  description: "Ingest a new judicial decision from a verified hanrei source, linking it to the appropriate court tier.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    courtCollection: reqStr(),
    caseNumber: reqStr(),
    judgmentDate: reqTs(),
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
  displayName: "Run Source Verification",
  description: "Execute a full verification pass across all registered hanrei sources, re-fetching each URL and comparing digests.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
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

export const actionPromoteToGazette = defineCreateObjectAction({
  objectType: objGazettePublication,
  apiName: "promote-to-gazette",
  displayName: "Promote to Gazette",
  description: "Create a new gazette publication bundling verified case law records for formal release.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    publicationDate: reqTs(),
    publicationNumber: reqStr(),
    isPublished: reqBool(),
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
  displayName: "Flag Statute Revision",
  description: "Mark a statute reference as superseded by a newer revision, triggering re-verification of citing case law records.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    statuteName: reqStr(),
    articleNumber: reqStr(),
    revisionDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
