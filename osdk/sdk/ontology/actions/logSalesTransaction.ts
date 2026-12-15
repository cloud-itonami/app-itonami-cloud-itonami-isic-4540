import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace logSalesTransaction {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    buyerName: {
      displayName: 'BuyerName';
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
    paymentMethod: {
      displayName: 'PaymentMethod';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    saleAmount: {
      displayName: 'SaleAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    saleDate: {
      displayName: 'SaleDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    transactionId: {
      displayName: 'TransactionId';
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
   * Records a completed motorcycle or parts sale with buyer details and payment information.
   */
  export interface Params {
    readonly buyerName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly paymentMethod?: ActionParam.PrimitiveType<'string'> | null;

    readonly saleAmount: ActionParam.PrimitiveType<'double'>;

    readonly saleDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly transactionId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a completed motorcycle or parts sale with buyer details and payment information.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: logSalesTransaction.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<logSalesTransaction.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a completed motorcycle or parts sale with buyer details and payment information.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} buyerName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [paymentMethod]
 * @param {ActionParam.PrimitiveType<"double">} saleAmount
 * @param {ActionParam.PrimitiveType<"timestamp">} [saleDate]
 * @param {ActionParam.PrimitiveType<"string">} transactionId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface logSalesTransaction extends ActionDefinition<logSalesTransaction.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logSalesTransaction';
    description: 'Records a completed motorcycle or parts sale with buyer details and payment information.';
    displayName: 'Log Sales Transaction';
    modifiedEntities: {
      SalesTransaction: {
        created: true;
        modified: false;
      };
    };
    parameters: logSalesTransaction.ParamsDefinition;
    rid: 'ri.action.log-sales-transaction';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'log-sales-transaction';

    signatures: logSalesTransaction.Signatures;
  };
  apiName: 'logSalesTransaction';
  type: 'action';
  unsanitizedApiName: 'log-sales-transaction';
  osdkMetadata: typeof $osdkMetadata;
}

export const logSalesTransaction: logSalesTransaction = {
  apiName: 'logSalesTransaction',
  type: 'action',
  unsanitizedApiName: 'log-sales-transaction',
  osdkMetadata: $osdkMetadata,
};
