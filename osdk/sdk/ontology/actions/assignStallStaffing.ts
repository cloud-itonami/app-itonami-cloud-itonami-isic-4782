import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace assignStallStaffing {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    isOnDuty: {
      displayName: 'IsOnDuty';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    role: {
      displayName: 'Role';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    shiftEnd: {
      displayName: 'ShiftEnd';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    shiftStart: {
      displayName: 'ShiftStart';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    staffName: {
      displayName: 'StaffName';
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
   * Assign a staff member to a stall pitch for a defined shift period.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isOnDuty?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly role: ActionParam.PrimitiveType<'string'>;

    readonly shiftEnd?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly shiftStart: ActionParam.PrimitiveType<'timestamp'>;

    readonly staffName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Assign a staff member to a stall pitch for a defined shift period.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: assignStallStaffing.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<assignStallStaffing.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Assign a staff member to a stall pitch for a defined shift period.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isOnDuty]
 * @param {ActionParam.PrimitiveType<"string">} role
 * @param {ActionParam.PrimitiveType<"timestamp">} [shiftEnd]
 * @param {ActionParam.PrimitiveType<"timestamp">} shiftStart
 * @param {ActionParam.PrimitiveType<"string">} staffName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface assignStallStaffing extends ActionDefinition<assignStallStaffing.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'assignStallStaffing';
    description: 'Assign a staff member to a stall pitch for a defined shift period.';
    displayName: 'Assign Stall Staffing';
    modifiedEntities: {
      StallStaffingAssignment: {
        created: true;
        modified: false;
      };
    };
    parameters: assignStallStaffing.ParamsDefinition;
    rid: 'ri.action.assign-stall-staffing';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'assign-stall-staffing';

    signatures: assignStallStaffing.Signatures;
  };
  apiName: 'assignStallStaffing';
  type: 'action';
  unsanitizedApiName: 'assign-stall-staffing';
  osdkMetadata: typeof $osdkMetadata;
}

export const assignStallStaffing: assignStallStaffing = {
  apiName: 'assignStallStaffing',
  type: 'action',
  unsanitizedApiName: 'assign-stall-staffing',
  osdkMetadata: $osdkMetadata,
};
