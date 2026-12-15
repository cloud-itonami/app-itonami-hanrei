import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace runSourceVerification {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    completedAt: {
      displayName: 'CompletedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    driftCount: {
      displayName: 'DriftCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
    isPassing: {
      displayName: 'IsPassing';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    matchCount: {
      displayName: 'MatchCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    runId: {
      displayName: 'RunId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    startedAt: {
      displayName: 'StartedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    unconfirmedCount: {
      displayName: 'UnconfirmedCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
   * Trigger a full re-verification of all registered sources against their observed URLs, producing a new VerificationRun.
   */
  export interface Params {
    readonly completedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly driftCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isPassing?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly matchCount: ActionParam.PrimitiveType<'integer'>;

    readonly runId: ActionParam.PrimitiveType<'string'>;

    readonly startedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly unconfirmedCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Trigger a full re-verification of all registered sources against their observed URLs, producing a new VerificationRun.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: runSourceVerification.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<runSourceVerification.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Trigger a full re-verification of all registered sources against their observed URLs, producing a new VerificationRun.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} completedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} [driftCount]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isPassing]
 * @param {ActionParam.PrimitiveType<"integer">} matchCount
 * @param {ActionParam.PrimitiveType<"string">} runId
 * @param {ActionParam.PrimitiveType<"timestamp">} startedAt
 * @param {ActionParam.PrimitiveType<"integer">} [unconfirmedCount]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface runSourceVerification extends ActionDefinition<runSourceVerification.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'runSourceVerification';
    description: 'Trigger a full re-verification of all registered sources against their observed URLs, producing a new VerificationRun.';
    displayName: 'ソース検証実行';
    modifiedEntities: {
      VerificationRun: {
        created: true;
        modified: false;
      };
    };
    parameters: runSourceVerification.ParamsDefinition;
    rid: 'ri.action.run-source-verification';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'run-source-verification';

    signatures: runSourceVerification.Signatures;
  };
  apiName: 'runSourceVerification';
  type: 'action';
  unsanitizedApiName: 'run-source-verification';
  osdkMetadata: typeof $osdkMetadata;
}

export const runSourceVerification: runSourceVerification = {
  apiName: 'runSourceVerification',
  type: 'action',
  unsanitizedApiName: 'run-source-verification',
  osdkMetadata: $osdkMetadata,
};
