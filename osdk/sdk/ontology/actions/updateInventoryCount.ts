import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updateInventoryCount {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    category: {
      displayName: 'Category';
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
    lastCountedAt: {
      displayName: 'LastCountedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    quantityOnHand: {
      displayName: 'QuantityOnHand';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    restockThreshold: {
      displayName: 'RestockThreshold';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    skuCode: {
      displayName: 'SkuCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    unitPrice: {
      displayName: 'UnitPrice';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Record a physical stock count update for a textile, clothing or footwear item.
   */
  export interface Params {
    readonly category: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastCountedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly quantityOnHand?: ActionParam.PrimitiveType<'integer'> | null;

    readonly restockThreshold?: ActionParam.PrimitiveType<'integer'> | null;

    readonly skuCode: ActionParam.PrimitiveType<'string'>;

    readonly unitPrice: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record a physical stock count update for a textile, clothing or footwear item.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateInventoryCount.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateInventoryCount.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record a physical stock count update for a textile, clothing or footwear item.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} category
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastCountedAt]
 * @param {ActionParam.PrimitiveType<"integer">} [quantityOnHand]
 * @param {ActionParam.PrimitiveType<"integer">} [restockThreshold]
 * @param {ActionParam.PrimitiveType<"string">} skuCode
 * @param {ActionParam.PrimitiveType<"double">} unitPrice
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface updateInventoryCount extends ActionDefinition<updateInventoryCount.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateInventoryCount';
    description: 'Record a physical stock count update for a textile, clothing or footwear item.';
    displayName: 'Update Inventory Count';
    modifiedEntities: {
      TextileInventoryItem: {
        created: true;
        modified: false;
      };
    };
    parameters: updateInventoryCount.ParamsDefinition;
    rid: 'ri.action.update-inventory-count';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-inventory-count';

    signatures: updateInventoryCount.Signatures;
  };
  apiName: 'updateInventoryCount';
  type: 'action';
  unsanitizedApiName: 'update-inventory-count';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateInventoryCount: updateInventoryCount = {
  apiName: 'updateInventoryCount',
  type: 'action',
  unsanitizedApiName: 'update-inventory-count',
  osdkMetadata: $osdkMetadata,
};
