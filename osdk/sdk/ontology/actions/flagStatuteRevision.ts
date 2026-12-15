import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace flagStatuteRevision {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    articleNumber: {
      displayName: 'ArticleNumber';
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
    isInForce: {
      displayName: 'IsInForce';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    recordId: {
      displayName: 'RecordId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    referenceId: {
      displayName: 'ReferenceId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    revisionDate: {
      displayName: 'RevisionDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    statuteNameJa: {
      displayName: 'StatuteNameJa';
      multiplicity: false;
      nullable: false;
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
   * Record a new revision date for a statute reference and update its in-force status.
   */
  export interface Params {
    readonly articleNumber: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isInForce?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly recordId?: ActionParam.PrimitiveType<'string'> | null;

    readonly referenceId: ActionParam.PrimitiveType<'string'>;

    readonly revisionDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly statuteNameJa: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record a new revision date for a statute reference and update its in-force status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: flagStatuteRevision.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<flagStatuteRevision.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record a new revision date for a statute reference and update its in-force status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} articleNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isInForce]
 * @param {ActionParam.PrimitiveType<"string">} [recordId]
 * @param {ActionParam.PrimitiveType<"string">} referenceId
 * @param {ActionParam.PrimitiveType<"timestamp">} revisionDate
 * @param {ActionParam.PrimitiveType<"string">} statuteNameJa
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface flagStatuteRevision extends ActionDefinition<flagStatuteRevision.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'flagStatuteRevision';
    description: 'Record a new revision date for a statute reference and update its in-force status.';
    displayName: '法令改正登録';
    modifiedEntities: {
      StatuteReference: {
        created: true;
        modified: false;
      };
    };
    parameters: flagStatuteRevision.ParamsDefinition;
    rid: 'ri.action.flag-statute-revision';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'flag-statute-revision';

    signatures: flagStatuteRevision.Signatures;
  };
  apiName: 'flagStatuteRevision';
  type: 'action';
  unsanitizedApiName: 'flag-statute-revision';
  osdkMetadata: typeof $osdkMetadata;
}

export const flagStatuteRevision: flagStatuteRevision = {
  apiName: 'flagStatuteRevision',
  type: 'action',
  unsanitizedApiName: 'flag-statute-revision',
  osdkMetadata: $osdkMetadata,
};
