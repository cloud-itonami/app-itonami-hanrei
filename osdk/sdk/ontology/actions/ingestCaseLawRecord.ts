import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace ingestCaseLawRecord {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    caseNumber: {
      displayName: 'CaseNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    courtTierId: {
      displayName: 'CourtTierId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    decisionDate: {
      displayName: 'DecisionDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    digestHash: {
      displayName: 'DigestHash';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isPublished: {
      displayName: 'IsPublished';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    legalDomain: {
      displayName: 'LegalDomain';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    publicationId: {
      displayName: 'PublicationId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    recordId: {
      displayName: 'RecordId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sourceId: {
      displayName: 'SourceId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    tierId: {
      displayName: 'TierId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Ingest a new case law record from a verified source, computing the digest hash and linking to the issuing court tier.
   */
  export interface Params {
    readonly caseNumber: ActionParam.PrimitiveType<'string'>;

    readonly courtTierId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly decisionDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly digestHash?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isPublished?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly legalDomain: ActionParam.PrimitiveType<'string'>;

    readonly publicationId?: ActionParam.PrimitiveType<'string'> | null;

    readonly recordId: ActionParam.PrimitiveType<'string'>;

    readonly sourceId?: ActionParam.PrimitiveType<'string'> | null;

    readonly tierId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Ingest a new case law record from a verified source, computing the digest hash and linking to the issuing court tier.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: ingestCaseLawRecord.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<ingestCaseLawRecord.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Ingest a new case law record from a verified source, computing the digest hash and linking to the issuing court tier.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} caseNumber
 * @param {ActionParam.PrimitiveType<"string">} courtTierId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [decisionDate]
 * @param {ActionParam.PrimitiveType<"string">} [digestHash]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isPublished]
 * @param {ActionParam.PrimitiveType<"string">} legalDomain
 * @param {ActionParam.PrimitiveType<"string">} [publicationId]
 * @param {ActionParam.PrimitiveType<"string">} recordId
 * @param {ActionParam.PrimitiveType<"string">} [sourceId]
 * @param {ActionParam.PrimitiveType<"string">} [tierId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface ingestCaseLawRecord extends ActionDefinition<ingestCaseLawRecord.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'ingestCaseLawRecord';
    description: 'Ingest a new case law record from a verified source, computing the digest hash and linking to the issuing court tier.';
    displayName: '判例記録取込';
    modifiedEntities: {
      CaseLawRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: ingestCaseLawRecord.ParamsDefinition;
    rid: 'ri.action.ingest-case-law-record';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'ingest-case-law-record';

    signatures: ingestCaseLawRecord.Signatures;
  };
  apiName: 'ingestCaseLawRecord';
  type: 'action';
  unsanitizedApiName: 'ingest-case-law-record';
  osdkMetadata: typeof $osdkMetadata;
}

export const ingestCaseLawRecord: ingestCaseLawRecord = {
  apiName: 'ingestCaseLawRecord',
  type: 'action',
  unsanitizedApiName: 'ingest-case-law-record',
  osdkMetadata: $osdkMetadata,
};
