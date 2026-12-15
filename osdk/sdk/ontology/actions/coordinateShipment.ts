import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace coordinateShipment {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    destinationRegion: {
      displayName: 'DestinationRegion';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    isDelivered: {
      displayName: 'IsDelivered';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    shippedAt: {
      displayName: 'ShippedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    unitCount: {
      displayName: 'UnitCount';
      multiplicity: false;
      nullable: false;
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
   * Coordinate an outbound product shipment of finished musical instruments to a destination region.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly destinationRegion: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isDelivered?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly shippedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly unitCount: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Coordinate an outbound product shipment of finished musical instruments to a destination region.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: coordinateShipment.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<coordinateShipment.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Coordinate an outbound product shipment of finished musical instruments to a destination region.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} destinationRegion
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isDelivered]
 * @param {ActionParam.PrimitiveType<"timestamp">} shippedAt
 * @param {ActionParam.PrimitiveType<"integer">} unitCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface coordinateShipment extends ActionDefinition<coordinateShipment.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'coordinateShipment';
    description: 'Coordinate an outbound product shipment of finished musical instruments to a destination region.';
    displayName: 'Coordinate Shipment';
    modifiedEntities: {
      ShipmentRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: coordinateShipment.ParamsDefinition;
    rid: 'ri.action.coordinate-shipment';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'coordinate-shipment';

    signatures: coordinateShipment.Signatures;
  };
  apiName: 'coordinateShipment';
  type: 'action';
  unsanitizedApiName: 'coordinate-shipment';
  osdkMetadata: typeof $osdkMetadata;
}

export const coordinateShipment: coordinateShipment = {
  apiName: 'coordinateShipment',
  type: 'action',
  unsanitizedApiName: 'coordinate-shipment',
  osdkMetadata: $osdkMetadata,
};
