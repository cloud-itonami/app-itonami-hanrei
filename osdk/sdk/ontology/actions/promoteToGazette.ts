import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace promoteToGazette {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    contentCount: {
      displayName: 'ContentCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    isOfficial: {
      displayName: 'IsOfficial';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    publicationDate: {
      displayName: 'PublicationDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    publicationId: {
      displayName: 'PublicationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    publicationNumber: {
      displayName: 'PublicationNumber';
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
   * Create a new gazette publication event and associate eligible case law records with it.
   */
  export interface Params {
    readonly contentCount: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isOfficial?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly publicationDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly publicationId: ActionParam.PrimitiveType<'string'>;

    readonly publicationNumber: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a new gazette publication event and associate eligible case law records with it.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: promoteToGazette.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<promoteToGazette.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a new gazette publication event and associate eligible case law records with it.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} contentCount
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isOfficial]
 * @param {ActionParam.PrimitiveType<"timestamp">} publicationDate
 * @param {ActionParam.PrimitiveType<"string">} publicationId
 * @param {ActionParam.PrimitiveType<"string">} publicationNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface promoteToGazette extends ActionDefinition<promoteToGazette.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'promoteToGazette';
    description: 'Create a new gazette publication event and associate eligible case law records with it.';
    displayName: '官報発行昇格';
    modifiedEntities: {
      GazettePublication: {
        created: true;
        modified: false;
      };
    };
    parameters: promoteToGazette.ParamsDefinition;
    rid: 'ri.action.promote-to-gazette';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'promote-to-gazette';

    signatures: promoteToGazette.Signatures;
  };
  apiName: 'promoteToGazette';
  type: 'action';
  unsanitizedApiName: 'promote-to-gazette';
  osdkMetadata: typeof $osdkMetadata;
}

export const promoteToGazette: promoteToGazette = {
  apiName: 'promoteToGazette',
  type: 'action',
  unsanitizedApiName: 'promote-to-gazette',
  osdkMetadata: $osdkMetadata,
};
