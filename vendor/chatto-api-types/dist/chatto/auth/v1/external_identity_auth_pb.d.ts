import type { BinaryReadOptions, FieldList, JsonReadOptions, JsonValue, PartialMessage, PlainMessage } from "@bufbuild/protobuf";
import { Message, proto3 } from "@bufbuild/protobuf";
import { LinkedExternalIdentity } from "../../api/v1/external_identities_pb.js";
/**
 * Mode of a pending external identity confirmation flow.
 *
 * @generated from enum chatto.auth.v1.ExternalIdentityFlowKind
 */
export declare enum ExternalIdentityFlowKind {
    /**
     * The flow kind was not specified.
     *
     * @generated from enum value: EXTERNAL_IDENTITY_FLOW_KIND_UNSPECIFIED = 0;
     */
    UNSPECIFIED = 0,
    /**
     * Create a new passwordless account and link the provider identity.
     *
     * @generated from enum value: EXTERNAL_IDENTITY_FLOW_KIND_CREATE_ACCOUNT = 1;
     */
    CREATE_ACCOUNT = 1,
    /**
     * Link the provider identity to the authenticated account.
     *
     * @generated from enum value: EXTERNAL_IDENTITY_FLOW_KIND_LINK_ACCOUNT = 2;
     */
    LINK_ACCOUNT = 2
}
/**
 * Metadata about a pending external identity flow. The provider subject is not
 * exposed; clients only need user-facing provider/profile hints.
 *
 * @generated from message chatto.auth.v1.PendingExternalIdentity
 */
export declare class PendingExternalIdentity extends Message<PendingExternalIdentity> {
    /**
     * Pending flow kind.
     *
     * @generated from field: chatto.auth.v1.ExternalIdentityFlowKind kind = 1;
     */
    kind: ExternalIdentityFlowKind;
    /**
     * Provider ID that produced the identity.
     *
     * @generated from field: string provider_id = 2;
     */
    providerId: string;
    /**
     * Provider type that produced the identity.
     *
     * @generated from field: string provider_type = 3;
     */
    providerType: string;
    /**
     * Provider label shown to the user.
     *
     * @generated from field: string provider_label = 4;
     */
    providerLabel: string;
    /**
     * Verified email supplied by the provider, when available.
     *
     * @generated from field: string verified_email = 5;
     */
    verifiedEmail: string;
    /**
     * Suggested username derived from provider profile hints.
     *
     * @generated from field: string login_hint = 6;
     */
    loginHint: string;
    /**
     * Suggested display name derived from provider profile hints.
     *
     * @generated from field: string display_name_hint = 7;
     */
    displayNameHint: string;
    /**
     * User ID this link flow is bound to. Empty for create flows.
     *
     * @generated from field: string bound_user_id = 8;
     */
    boundUserId: string;
    /**
     * Internal path the client should return to after confirmation.
     *
     * @generated from field: string redirect_path = 9;
     */
    redirectPath: string;
    constructor(data?: PartialMessage<PendingExternalIdentity>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.auth.v1.PendingExternalIdentity";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): PendingExternalIdentity;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): PendingExternalIdentity;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): PendingExternalIdentity;
    static equals(a: PendingExternalIdentity | PlainMessage<PendingExternalIdentity> | undefined, b: PendingExternalIdentity | PlainMessage<PendingExternalIdentity> | undefined): boolean;
}
/**
 * Request to inspect a pending external identity flow.
 *
 * @generated from message chatto.auth.v1.GetPendingExternalIdentityRequest
 */
export declare class GetPendingExternalIdentityRequest extends Message<GetPendingExternalIdentityRequest> {
    /**
     * Raw pending flow token from the provider callback redirect.
     *
     * @generated from field: string token = 1;
     */
    token: string;
    constructor(data?: PartialMessage<GetPendingExternalIdentityRequest>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.auth.v1.GetPendingExternalIdentityRequest";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): GetPendingExternalIdentityRequest;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): GetPendingExternalIdentityRequest;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): GetPendingExternalIdentityRequest;
    static equals(a: GetPendingExternalIdentityRequest | PlainMessage<GetPendingExternalIdentityRequest> | undefined, b: GetPendingExternalIdentityRequest | PlainMessage<GetPendingExternalIdentityRequest> | undefined): boolean;
}
/**
 * Result of inspecting a pending external identity flow.
 *
 * @generated from message chatto.auth.v1.GetPendingExternalIdentityResponse
 */
export declare class GetPendingExternalIdentityResponse extends Message<GetPendingExternalIdentityResponse> {
    /**
     * Pending flow metadata.
     *
     * @generated from field: chatto.auth.v1.PendingExternalIdentity pending = 1;
     */
    pending?: PendingExternalIdentity;
    constructor(data?: PartialMessage<GetPendingExternalIdentityResponse>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.auth.v1.GetPendingExternalIdentityResponse";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): GetPendingExternalIdentityResponse;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): GetPendingExternalIdentityResponse;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): GetPendingExternalIdentityResponse;
    static equals(a: GetPendingExternalIdentityResponse | PlainMessage<GetPendingExternalIdentityResponse> | undefined, b: GetPendingExternalIdentityResponse | PlainMessage<GetPendingExternalIdentityResponse> | undefined): boolean;
}
/**
 * Request to create a new passwordless account from a pending provider identity.
 *
 * @generated from message chatto.auth.v1.CreateExternalIdentityAccountRequest
 */
export declare class CreateExternalIdentityAccountRequest extends Message<CreateExternalIdentityAccountRequest> {
    /**
     * Raw pending create token from the provider callback redirect.
     *
     * @generated from field: string token = 1;
     */
    token: string;
    /**
     * Desired username.
     *
     * @generated from field: string login = 2;
     */
    login: string;
    constructor(data?: PartialMessage<CreateExternalIdentityAccountRequest>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.auth.v1.CreateExternalIdentityAccountRequest";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): CreateExternalIdentityAccountRequest;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): CreateExternalIdentityAccountRequest;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): CreateExternalIdentityAccountRequest;
    static equals(a: CreateExternalIdentityAccountRequest | PlainMessage<CreateExternalIdentityAccountRequest> | undefined, b: CreateExternalIdentityAccountRequest | PlainMessage<CreateExternalIdentityAccountRequest> | undefined): boolean;
}
/**
 * Result of creating an account from a pending provider identity.
 *
 * @generated from message chatto.auth.v1.CreateExternalIdentityAccountResponse
 */
export declare class CreateExternalIdentityAccountResponse extends Message<CreateExternalIdentityAccountResponse> {
    /**
     * Newly created user ID.
     *
     * @generated from field: string user_id = 1;
     */
    userId: string;
    /**
     * Newly created username.
     *
     * @generated from field: string login = 2;
     */
    login: string;
    /**
     * Bearer token for the new session.
     *
     * @generated from field: string token = 3;
     */
    token: string;
    constructor(data?: PartialMessage<CreateExternalIdentityAccountResponse>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.auth.v1.CreateExternalIdentityAccountResponse";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): CreateExternalIdentityAccountResponse;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): CreateExternalIdentityAccountResponse;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): CreateExternalIdentityAccountResponse;
    static equals(a: CreateExternalIdentityAccountResponse | PlainMessage<CreateExternalIdentityAccountResponse> | undefined, b: CreateExternalIdentityAccountResponse | PlainMessage<CreateExternalIdentityAccountResponse> | undefined): boolean;
}
/**
 * Request to cancel a pending external identity flow.
 *
 * @generated from message chatto.auth.v1.CancelExternalIdentityFlowRequest
 */
export declare class CancelExternalIdentityFlowRequest extends Message<CancelExternalIdentityFlowRequest> {
    /**
     * Raw pending flow token.
     *
     * @generated from field: string token = 1;
     */
    token: string;
    constructor(data?: PartialMessage<CancelExternalIdentityFlowRequest>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.auth.v1.CancelExternalIdentityFlowRequest";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): CancelExternalIdentityFlowRequest;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): CancelExternalIdentityFlowRequest;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): CancelExternalIdentityFlowRequest;
    static equals(a: CancelExternalIdentityFlowRequest | PlainMessage<CancelExternalIdentityFlowRequest> | undefined, b: CancelExternalIdentityFlowRequest | PlainMessage<CancelExternalIdentityFlowRequest> | undefined): boolean;
}
/**
 * Result of cancelling a pending external identity flow.
 *
 * @generated from message chatto.auth.v1.CancelExternalIdentityFlowResponse
 */
export declare class CancelExternalIdentityFlowResponse extends Message<CancelExternalIdentityFlowResponse> {
    /**
     * True when a pending flow was removed or already absent.
     *
     * @generated from field: bool cancelled = 1;
     */
    cancelled: boolean;
    constructor(data?: PartialMessage<CancelExternalIdentityFlowResponse>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.auth.v1.CancelExternalIdentityFlowResponse";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): CancelExternalIdentityFlowResponse;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): CancelExternalIdentityFlowResponse;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): CancelExternalIdentityFlowResponse;
    static equals(a: CancelExternalIdentityFlowResponse | PlainMessage<CancelExternalIdentityFlowResponse> | undefined, b: CancelExternalIdentityFlowResponse | PlainMessage<CancelExternalIdentityFlowResponse> | undefined): boolean;
}
/**
 * Request to confirm a pending provider link using the flow capability token.
 *
 * @generated from message chatto.auth.v1.ConfirmExternalIdentityLinkRequest
 */
export declare class ConfirmExternalIdentityLinkRequest extends Message<ConfirmExternalIdentityLinkRequest> {
    /**
     * Raw pending link token from the provider callback redirect.
     *
     * @generated from field: string token = 1;
     */
    token: string;
    constructor(data?: PartialMessage<ConfirmExternalIdentityLinkRequest>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.auth.v1.ConfirmExternalIdentityLinkRequest";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): ConfirmExternalIdentityLinkRequest;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): ConfirmExternalIdentityLinkRequest;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): ConfirmExternalIdentityLinkRequest;
    static equals(a: ConfirmExternalIdentityLinkRequest | PlainMessage<ConfirmExternalIdentityLinkRequest> | undefined, b: ConfirmExternalIdentityLinkRequest | PlainMessage<ConfirmExternalIdentityLinkRequest> | undefined): boolean;
}
/**
 * Result of confirming a provider identity link.
 *
 * @generated from message chatto.auth.v1.ConfirmExternalIdentityLinkResponse
 */
export declare class ConfirmExternalIdentityLinkResponse extends Message<ConfirmExternalIdentityLinkResponse> {
    /**
     * Linked identity metadata.
     *
     * @generated from field: chatto.api.v1.LinkedExternalIdentity linked_identity = 1;
     */
    linkedIdentity?: LinkedExternalIdentity;
    constructor(data?: PartialMessage<ConfirmExternalIdentityLinkResponse>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.auth.v1.ConfirmExternalIdentityLinkResponse";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): ConfirmExternalIdentityLinkResponse;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): ConfirmExternalIdentityLinkResponse;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): ConfirmExternalIdentityLinkResponse;
    static equals(a: ConfirmExternalIdentityLinkResponse | PlainMessage<ConfirmExternalIdentityLinkResponse> | undefined, b: ConfirmExternalIdentityLinkResponse | PlainMessage<ConfirmExternalIdentityLinkResponse> | undefined): boolean;
}
//# sourceMappingURL=external_identity_auth_pb.d.ts.map