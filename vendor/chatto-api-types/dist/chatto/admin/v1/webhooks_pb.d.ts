import type { BinaryReadOptions, FieldList, JsonReadOptions, JsonValue, PartialMessage, PlainMessage } from "@bufbuild/protobuf";
import { Message, proto3 } from "@bufbuild/protobuf";
import { ImageUpload } from "../../api/v1/common_pb.js";
/**
 * A channel webhook: a token-authorized endpoint that posts messages into a
 * specific room under a synthetic, non-human webhook identity (FDR-902). The
 * secret token is embedded in the post URL and is only ever returned once, at
 * creation and regeneration time.
 *
 * @generated from message chatto.admin.v1.Webhook
 */
export declare class Webhook extends Message<Webhook> {
    /**
     * Webhook identifier.
     *
     * @generated from field: string id = 1;
     */
    id: string;
    /**
     * Room this webhook posts into.
     *
     * @generated from field: string room_id = 2;
     */
    roomId: string;
    /**
     * Human-facing webhook name and default author display name.
     *
     * @generated from field: string name = 3;
     */
    name: string;
    /**
     * Default avatar image URL for the webhook identity, when set.
     *
     * @generated from field: optional string avatar_url = 4;
     */
    avatarUrl?: string;
    /**
     * User ID of the administrator who created the webhook.
     *
     * @generated from field: string created_by = 5;
     */
    createdBy: string;
    /**
     * Creation time in Unix milliseconds.
     *
     * @generated from field: int64 created_at_ms = 6;
     */
    createdAtMs: bigint;
    /**
     * When true, the webhook is retained but rejects inbound posts.
     *
     * @generated from field: bool disabled = 7;
     */
    disabled: boolean;
    /**
     * User ID of the synthetic webhook user that authors this webhook's messages.
     *
     * @generated from field: string user_id = 8;
     */
    userId: string;
    constructor(data?: PartialMessage<Webhook>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.Webhook";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): Webhook;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): Webhook;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): Webhook;
    static equals(a: Webhook | PlainMessage<Webhook> | undefined, b: Webhook | PlainMessage<Webhook> | undefined): boolean;
}
/**
 * Request to create a webhook against a room.
 *
 * @generated from message chatto.admin.v1.CreateWebhookRequest
 */
export declare class CreateWebhookRequest extends Message<CreateWebhookRequest> {
    /**
     * Required. Room the webhook posts into.
     *
     * @generated from field: string room_id = 1;
     */
    roomId: string;
    /**
     * Required. Webhook name / default author display name.
     *
     * @generated from field: string name = 2;
     */
    name: string;
    /**
     * Optional default avatar image, processed into a stored asset.
     *
     * @generated from field: chatto.api.v1.ImageUpload avatar = 3;
     */
    avatar?: ImageUpload;
    constructor(data?: PartialMessage<CreateWebhookRequest>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.CreateWebhookRequest";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): CreateWebhookRequest;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): CreateWebhookRequest;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): CreateWebhookRequest;
    static equals(a: CreateWebhookRequest | PlainMessage<CreateWebhookRequest> | undefined, b: CreateWebhookRequest | PlainMessage<CreateWebhookRequest> | undefined): boolean;
}
/**
 * Result of creating a webhook, including the one-time secret.
 *
 * @generated from message chatto.admin.v1.CreateWebhookResponse
 */
export declare class CreateWebhookResponse extends Message<CreateWebhookResponse> {
    /**
     * The created webhook.
     *
     * @generated from field: chatto.admin.v1.Webhook webhook = 1;
     */
    webhook?: Webhook;
    /**
     * Raw secret token. Shown once; only its hash is stored server-side.
     *
     * @generated from field: string token = 2;
     */
    token: string;
    /**
     * Full post URL (base URL + webhook id + token). Shown once.
     *
     * @generated from field: string url = 3;
     */
    url: string;
    constructor(data?: PartialMessage<CreateWebhookResponse>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.CreateWebhookResponse";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): CreateWebhookResponse;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): CreateWebhookResponse;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): CreateWebhookResponse;
    static equals(a: CreateWebhookResponse | PlainMessage<CreateWebhookResponse> | undefined, b: CreateWebhookResponse | PlainMessage<CreateWebhookResponse> | undefined): boolean;
}
/**
 * Request to update a webhook's mutable fields. Unset fields are unchanged.
 *
 * @generated from message chatto.admin.v1.UpdateWebhookRequest
 */
export declare class UpdateWebhookRequest extends Message<UpdateWebhookRequest> {
    /**
     * Required. Webhook to update.
     *
     * @generated from field: string id = 1;
     */
    id: string;
    /**
     * New name, when changing it.
     *
     * @generated from field: optional string name = 2;
     */
    name?: string;
    /**
     * New avatar image, when replacing it.
     *
     * @generated from field: chatto.api.v1.ImageUpload avatar = 3;
     */
    avatar?: ImageUpload;
    /**
     * When true, remove the current avatar (mutually exclusive with `avatar`).
     *
     * @generated from field: optional bool clear_avatar = 4;
     */
    clearAvatar?: boolean;
    /**
     * New disabled state, when changing it.
     *
     * @generated from field: optional bool disabled = 5;
     */
    disabled?: boolean;
    constructor(data?: PartialMessage<UpdateWebhookRequest>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.UpdateWebhookRequest";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): UpdateWebhookRequest;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): UpdateWebhookRequest;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): UpdateWebhookRequest;
    static equals(a: UpdateWebhookRequest | PlainMessage<UpdateWebhookRequest> | undefined, b: UpdateWebhookRequest | PlainMessage<UpdateWebhookRequest> | undefined): boolean;
}
/**
 * Result of updating a webhook.
 *
 * @generated from message chatto.admin.v1.UpdateWebhookResponse
 */
export declare class UpdateWebhookResponse extends Message<UpdateWebhookResponse> {
    /**
     * The updated webhook.
     *
     * @generated from field: chatto.admin.v1.Webhook webhook = 1;
     */
    webhook?: Webhook;
    constructor(data?: PartialMessage<UpdateWebhookResponse>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.UpdateWebhookResponse";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): UpdateWebhookResponse;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): UpdateWebhookResponse;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): UpdateWebhookResponse;
    static equals(a: UpdateWebhookResponse | PlainMessage<UpdateWebhookResponse> | undefined, b: UpdateWebhookResponse | PlainMessage<UpdateWebhookResponse> | undefined): boolean;
}
/**
 * Request to delete a webhook by ID.
 *
 * @generated from message chatto.admin.v1.DeleteWebhookRequest
 */
export declare class DeleteWebhookRequest extends Message<DeleteWebhookRequest> {
    /**
     * Required. Webhook to delete.
     *
     * @generated from field: string id = 1;
     */
    id: string;
    constructor(data?: PartialMessage<DeleteWebhookRequest>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.DeleteWebhookRequest";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): DeleteWebhookRequest;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): DeleteWebhookRequest;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): DeleteWebhookRequest;
    static equals(a: DeleteWebhookRequest | PlainMessage<DeleteWebhookRequest> | undefined, b: DeleteWebhookRequest | PlainMessage<DeleteWebhookRequest> | undefined): boolean;
}
/**
 * Result of deleting a webhook.
 *
 * @generated from message chatto.admin.v1.DeleteWebhookResponse
 */
export declare class DeleteWebhookResponse extends Message<DeleteWebhookResponse> {
    constructor(data?: PartialMessage<DeleteWebhookResponse>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.DeleteWebhookResponse";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): DeleteWebhookResponse;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): DeleteWebhookResponse;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): DeleteWebhookResponse;
    static equals(a: DeleteWebhookResponse | PlainMessage<DeleteWebhookResponse> | undefined, b: DeleteWebhookResponse | PlainMessage<DeleteWebhookResponse> | undefined): boolean;
}
/**
 * Request to list webhooks, optionally filtered to one room.
 *
 * @generated from message chatto.admin.v1.ListWebhooksRequest
 */
export declare class ListWebhooksRequest extends Message<ListWebhooksRequest> {
    /**
     * When set, only webhooks posting into this room are returned.
     *
     * @generated from field: optional string room_id = 1;
     */
    roomId?: string;
    constructor(data?: PartialMessage<ListWebhooksRequest>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.ListWebhooksRequest";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): ListWebhooksRequest;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): ListWebhooksRequest;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): ListWebhooksRequest;
    static equals(a: ListWebhooksRequest | PlainMessage<ListWebhooksRequest> | undefined, b: ListWebhooksRequest | PlainMessage<ListWebhooksRequest> | undefined): boolean;
}
/**
 * Response carrying the matching webhooks.
 *
 * @generated from message chatto.admin.v1.ListWebhooksResponse
 */
export declare class ListWebhooksResponse extends Message<ListWebhooksResponse> {
    /**
     * Webhooks, ordered by creation time.
     *
     * @generated from field: repeated chatto.admin.v1.Webhook webhooks = 1;
     */
    webhooks: Webhook[];
    constructor(data?: PartialMessage<ListWebhooksResponse>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.ListWebhooksResponse";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): ListWebhooksResponse;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): ListWebhooksResponse;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): ListWebhooksResponse;
    static equals(a: ListWebhooksResponse | PlainMessage<ListWebhooksResponse> | undefined, b: ListWebhooksResponse | PlainMessage<ListWebhooksResponse> | undefined): boolean;
}
/**
 * Request to regenerate a webhook's secret token, invalidating the previous one.
 *
 * @generated from message chatto.admin.v1.RegenerateWebhookTokenRequest
 */
export declare class RegenerateWebhookTokenRequest extends Message<RegenerateWebhookTokenRequest> {
    /**
     * Required. Webhook whose token is regenerated.
     *
     * @generated from field: string id = 1;
     */
    id: string;
    constructor(data?: PartialMessage<RegenerateWebhookTokenRequest>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.RegenerateWebhookTokenRequest";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): RegenerateWebhookTokenRequest;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): RegenerateWebhookTokenRequest;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): RegenerateWebhookTokenRequest;
    static equals(a: RegenerateWebhookTokenRequest | PlainMessage<RegenerateWebhookTokenRequest> | undefined, b: RegenerateWebhookTokenRequest | PlainMessage<RegenerateWebhookTokenRequest> | undefined): boolean;
}
/**
 * Result of regenerating a webhook token, including the new one-time secret.
 *
 * @generated from message chatto.admin.v1.RegenerateWebhookTokenResponse
 */
export declare class RegenerateWebhookTokenResponse extends Message<RegenerateWebhookTokenResponse> {
    /**
     * The webhook.
     *
     * @generated from field: chatto.admin.v1.Webhook webhook = 1;
     */
    webhook?: Webhook;
    /**
     * New raw secret token. Shown once.
     *
     * @generated from field: string token = 2;
     */
    token: string;
    /**
     * New full post URL. Shown once.
     *
     * @generated from field: string url = 3;
     */
    url: string;
    constructor(data?: PartialMessage<RegenerateWebhookTokenResponse>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.RegenerateWebhookTokenResponse";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): RegenerateWebhookTokenResponse;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): RegenerateWebhookTokenResponse;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): RegenerateWebhookTokenResponse;
    static equals(a: RegenerateWebhookTokenResponse | PlainMessage<RegenerateWebhookTokenResponse> | undefined, b: RegenerateWebhookTokenResponse | PlainMessage<RegenerateWebhookTokenResponse> | undefined): boolean;
}
//# sourceMappingURL=webhooks_pb.d.ts.map