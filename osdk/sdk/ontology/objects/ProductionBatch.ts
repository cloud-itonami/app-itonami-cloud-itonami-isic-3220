import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ShipmentRecord } from './ShipmentRecord.js';
import type { SafetyConcern } from './SafetyConcern.js';
import type { MaintenanceSchedule } from './MaintenanceSchedule.js';
import type { AuditLedgerEntry } from './AuditLedgerEntry.js';
import type { WorkshopPhase } from './WorkshopPhase.js';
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

export namespace ProductionBatch {
  export type PropertyKeys =
    | 'batchTimestamp'
    | 'createdAt'
    | 'defectRatePercent'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'instrumentFamily'
    | 'isApproved'
    | 'pitchAccuracyScore'
    | 'updatedAt'
    | 'validationDigest'
    | 'woodMoisturePercent';

  export interface Links {
    readonly currentPhase: $SingleLinkAccessor<WorkshopPhase>;
    readonly relatedMaintenance: $SingleLinkAccessor<MaintenanceSchedule>;
    readonly safetyConcerns: SafetyConcern.ObjectSet;
    readonly shipmentRecords: ShipmentRecord.ObjectSet;
    readonly sourceAuditEntry: $SingleLinkAccessor<AuditLedgerEntry>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BatchTimestamp'
     */
    readonly batchTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DefectRatePercent'
     */
    readonly defectRatePercent: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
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
     *   display name: 'InstrumentFamily'
     */
    readonly instrumentFamily: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsApproved'
     */
    readonly isApproved: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PitchAccuracyScore'
     */
    readonly pitchAccuracyScore: $PropType['double'] | undefined;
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
    /**
     *   property status: active
     *
     *   display name: 'WoodMoisturePercent'
     */
    readonly woodMoisturePercent: $PropType['double'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<ProductionBatch, ProductionBatch.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ProductionBatch.Props = keyof ProductionBatch.Props,
  > = $Osdk.Instance<ProductionBatch, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ProductionBatch.Props = keyof ProductionBatch.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ProductionBatch extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ProductionBatch';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ProductionBatch.ObjectSet;
    props: ProductionBatch.Props;
    linksType: ProductionBatch.Links;
    strictProps: ProductionBatch.StrictProps;
    requiredProps: 'entityId';
    apiName: 'ProductionBatch';
    description: 'A logged batch of musical instruments produced in the workshop, tracking instrument family, pitch accuracy, wood moisture, and defect rate.';
    displayName: 'Production Batch';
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
      currentPhase: $ObjectMetadata.Link<WorkshopPhase, false>;
      relatedMaintenance: $ObjectMetadata.Link<MaintenanceSchedule, false>;
      safetyConcerns: $ObjectMetadata.Link<SafetyConcern, true>;
      shipmentRecords: $ObjectMetadata.Link<ShipmentRecord, true>;
      sourceAuditEntry: $ObjectMetadata.Link<AuditLedgerEntry, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BatchTimestamp'
       */
      batchTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DefectRatePercent'
       */
      defectRatePercent: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
       *   display name: 'InstrumentFamily'
       */
      instrumentFamily: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsApproved'
       */
      isApproved: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PitchAccuracyScore'
       */
      pitchAccuracyScore: $PropertyDef<'double', 'nullable', 'single'>;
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
      /**
       *   property status: active
       *
       *   display name: 'WoodMoisturePercent'
       */
      woodMoisturePercent: $PropertyDef<'double', 'nullable', 'single'>;
    };
    rid: 'ri.ProductionBatch';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const ProductionBatch = {
  type: 'object',
  apiName: 'ProductionBatch',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ProductionBatch',
  },
} satisfies ProductionBatch & { internalDoNotUseMetadata: { rid: string } } as ProductionBatch;
