import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CaseLawRecord } from './CaseLawRecord.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace CourtTier {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'hasAppellateJurisdiction'
    | 'tierId'
    | 'tierNameJa'
    | 'tierNameRomaji'
    | 'tierRank'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly caseLawRecords: CaseLawRecord.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'HasAppellateJurisdiction'
     */
    readonly hasAppellateJurisdiction: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TierId'
     */
    readonly tierId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'TierNameJa'
     */
    readonly tierNameJa: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TierNameRomaji'
     */
    readonly tierNameRomaji: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TierRank'
     */
    readonly tierRank: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<CourtTier, CourtTier.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CourtTier.Props = keyof CourtTier.Props,
  > = $Osdk.Instance<CourtTier, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CourtTier.Props = keyof CourtTier.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CourtTier extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CourtTier';
  primaryKeyApiName: 'tierId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CourtTier.ObjectSet;
    props: CourtTier.Props;
    linksType: CourtTier.Links;
    strictProps: CourtTier.StrictProps;
    requiredProps: 'tierId';
    apiName: 'CourtTier';
    description: 'A judicial tier in the Japanese court system, from Supreme Court down to Summary Court, used to classify case law records.';
    displayName: '裁判所審級';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      caseLawRecords: $ObjectMetadata.Link<CaseLawRecord, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'tierId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'HasAppellateJurisdiction'
       */
      hasAppellateJurisdiction: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TierId'
       */
      tierId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TierNameJa'
       */
      tierNameJa: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TierNameRomaji'
       */
      tierNameRomaji: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TierRank'
       */
      tierRank: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.CourtTier';
    status: 'ACTIVE';
    titleProperty: 'tierId';
    type: 'object';
    visibility: undefined;
  };
}

export const CourtTier = {
  type: 'object',
  apiName: 'CourtTier',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'tierId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CourtTier',
  },
} satisfies CourtTier & { internalDoNotUseMetadata: { rid: string } } as CourtTier;
