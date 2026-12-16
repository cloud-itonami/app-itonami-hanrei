<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-hanrei — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-hanrei-v1`
- **Display Name**: Hanrei Case Law Intelligence
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `hanreiCaseLawIntelligenceToRepositoryAnchor` -> `gov.RepositoryAnchor`, `hanreiCaseLawIntelligenceToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 5 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `CaseLawRecord` (PK: `entityId`) — A single judicial decision ingested from one of the six court collections on courts.go.jp.
- `CourtTier` (PK: `entityId`) — A hierarchical court level within the Japanese judiciary, used to classify case law records.
- `GazettePublication` (PK: `entityId`) — A formal publication event in the kanpou (official gazette) or court gazette, promoting verified case law records.
- `HanreiSource` (PK: `entityId`) — A primary source catalog entry tracking a URL on courts.go.jp with observed HTTP status and content digest.
- `StatuteReference` (PK: `entityId`) — A reference to a Japanese statute or law cited within case law records, enabling cross-referencing between decisions and legislation.
- `VerificationRun` (PK: `entityId`) — A single execution of the source verification pipeline, tracking outcomes across all registered hanrei sources.
