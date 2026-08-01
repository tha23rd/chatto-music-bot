import type { BinaryReadOptions, FieldList, JsonReadOptions, JsonValue, PartialMessage, PlainMessage } from "@bufbuild/protobuf";
import { Message, proto3 } from "@bufbuild/protobuf";
import { ServerPublicProfile } from "../../api/v1/server_pb.js";
import { ImageUpload } from "../../api/v1/common_pb.js";
/**
 * Runtime-editable server profile settings.
 *
 * @generated from message chatto.admin.v1.ServerConfig
 */
export declare class ServerConfig extends Message<ServerConfig> {
    /**
     * Server name for page titles. Empty means the default is used.
     *
     * @generated from field: string server_name = 1;
     */
    serverName: string;
    /**
     * Short server description for OG link-preview metadata.
     *
     * @generated from field: string description = 2;
     */
    description: string;
    /**
     * Message of the day for the authenticated header.
     *
     * @generated from field: string motd = 3;
     */
    motd: string;
    /**
     * Welcome message shown on the login page.
     *
     * @generated from field: string welcome_message = 4;
     */
    welcomeMessage: string;
    constructor(data?: PartialMessage<ServerConfig>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.ServerConfig";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): ServerConfig;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): ServerConfig;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): ServerConfig;
    static equals(a: ServerConfig | PlainMessage<ServerConfig> | undefined, b: ServerConfig | PlainMessage<ServerConfig> | undefined): boolean;
}
/**
 * Request server profile settings.
 *
 * @generated from message chatto.admin.v1.GetServerConfigRequest
 */
export declare class GetServerConfigRequest extends Message<GetServerConfigRequest> {
    constructor(data?: PartialMessage<GetServerConfigRequest>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.GetServerConfigRequest";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): GetServerConfigRequest;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): GetServerConfigRequest;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): GetServerConfigRequest;
    static equals(a: GetServerConfigRequest | PlainMessage<GetServerConfigRequest> | undefined, b: GetServerConfigRequest | PlainMessage<GetServerConfigRequest> | undefined): boolean;
}
/**
 * Server profile settings plus effective public branding.
 *
 * @generated from message chatto.admin.v1.GetServerConfigResponse
 */
export declare class GetServerConfigResponse extends Message<GetServerConfigResponse> {
    /**
     * Runtime-editable server profile settings.
     *
     * @generated from field: chatto.admin.v1.ServerConfig config = 1;
     */
    config?: ServerConfig;
    /**
     * Effective public server profile and branding.
     *
     * @generated from field: chatto.api.v1.ServerPublicProfile public_profile = 3;
     */
    publicProfile?: ServerPublicProfile;
    constructor(data?: PartialMessage<GetServerConfigResponse>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.GetServerConfigResponse";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): GetServerConfigResponse;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): GetServerConfigResponse;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): GetServerConfigResponse;
    static equals(a: GetServerConfigResponse | PlainMessage<GetServerConfigResponse> | undefined, b: GetServerConfigResponse | PlainMessage<GetServerConfigResponse> | undefined): boolean;
}
/**
 * Request to update runtime-editable server profile settings.
 *
 * @generated from message chatto.admin.v1.UpdateServerConfigRequest
 */
export declare class UpdateServerConfigRequest extends Message<UpdateServerConfigRequest> {
    /**
     * Optional server name for page titles. Set to empty string to use default.
     *
     * @generated from field: optional string server_name = 1;
     */
    serverName?: string;
    /**
     * Optional short server description for OG link-preview metadata. Set to
     * empty string to clear.
     *
     * @generated from field: optional string description = 2;
     */
    description?: string;
    /**
     * Optional message of the day for the header. Set to empty string to clear.
     *
     * @generated from field: optional string motd = 3;
     */
    motd?: string;
    /**
     * Optional welcome message shown on the login page. Set to empty string to
     * clear.
     *
     * @generated from field: optional string welcome_message = 4;
     */
    welcomeMessage?: string;
    constructor(data?: PartialMessage<UpdateServerConfigRequest>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.UpdateServerConfigRequest";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): UpdateServerConfigRequest;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): UpdateServerConfigRequest;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): UpdateServerConfigRequest;
    static equals(a: UpdateServerConfigRequest | PlainMessage<UpdateServerConfigRequest> | undefined, b: UpdateServerConfigRequest | PlainMessage<UpdateServerConfigRequest> | undefined): boolean;
}
/**
 * Result of updating runtime-editable server profile settings.
 *
 * @generated from message chatto.admin.v1.UpdateServerConfigResponse
 */
export declare class UpdateServerConfigResponse extends Message<UpdateServerConfigResponse> {
    /**
     * Updated public server profile and branding.
     *
     * @generated from field: chatto.api.v1.ServerPublicProfile public_profile = 3;
     */
    publicProfile?: ServerPublicProfile;
    /**
     * Updated runtime-editable server profile settings.
     *
     * @generated from field: chatto.admin.v1.ServerConfig config = 2;
     */
    config?: ServerConfig;
    constructor(data?: PartialMessage<UpdateServerConfigResponse>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.UpdateServerConfigResponse";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): UpdateServerConfigResponse;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): UpdateServerConfigResponse;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): UpdateServerConfigResponse;
    static equals(a: UpdateServerConfigResponse | PlainMessage<UpdateServerConfigResponse> | undefined, b: UpdateServerConfigResponse | PlainMessage<UpdateServerConfigResponse> | undefined): boolean;
}
/**
 * Request to upload and set the public server logo.
 *
 * @generated from message chatto.admin.v1.UploadServerLogoRequest
 */
export declare class UploadServerLogoRequest extends Message<UploadServerLogoRequest> {
    /**
     * Image payload. The server validates, resizes, and stores a WebP logo.
     *
     * @generated from field: chatto.api.v1.ImageUpload image = 4;
     */
    image?: ImageUpload;
    constructor(data?: PartialMessage<UploadServerLogoRequest>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.UploadServerLogoRequest";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): UploadServerLogoRequest;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): UploadServerLogoRequest;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): UploadServerLogoRequest;
    static equals(a: UploadServerLogoRequest | PlainMessage<UploadServerLogoRequest> | undefined, b: UploadServerLogoRequest | PlainMessage<UploadServerLogoRequest> | undefined): boolean;
}
/**
 * Result of uploading the public server logo.
 *
 * @generated from message chatto.admin.v1.UploadServerLogoResponse
 */
export declare class UploadServerLogoResponse extends Message<UploadServerLogoResponse> {
    /**
     * Updated public server profile and branding.
     *
     * @generated from field: chatto.api.v1.ServerPublicProfile public_profile = 2;
     */
    publicProfile?: ServerPublicProfile;
    constructor(data?: PartialMessage<UploadServerLogoResponse>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.UploadServerLogoResponse";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): UploadServerLogoResponse;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): UploadServerLogoResponse;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): UploadServerLogoResponse;
    static equals(a: UploadServerLogoResponse | PlainMessage<UploadServerLogoResponse> | undefined, b: UploadServerLogoResponse | PlainMessage<UploadServerLogoResponse> | undefined): boolean;
}
/**
 * Request to clear the public server logo.
 *
 * @generated from message chatto.admin.v1.DeleteServerLogoRequest
 */
export declare class DeleteServerLogoRequest extends Message<DeleteServerLogoRequest> {
    constructor(data?: PartialMessage<DeleteServerLogoRequest>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.DeleteServerLogoRequest";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): DeleteServerLogoRequest;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): DeleteServerLogoRequest;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): DeleteServerLogoRequest;
    static equals(a: DeleteServerLogoRequest | PlainMessage<DeleteServerLogoRequest> | undefined, b: DeleteServerLogoRequest | PlainMessage<DeleteServerLogoRequest> | undefined): boolean;
}
/**
 * Result of clearing the public server logo.
 *
 * @generated from message chatto.admin.v1.DeleteServerLogoResponse
 */
export declare class DeleteServerLogoResponse extends Message<DeleteServerLogoResponse> {
    /**
     * Updated public server profile and branding.
     *
     * @generated from field: chatto.api.v1.ServerPublicProfile public_profile = 2;
     */
    publicProfile?: ServerPublicProfile;
    constructor(data?: PartialMessage<DeleteServerLogoResponse>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.DeleteServerLogoResponse";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): DeleteServerLogoResponse;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): DeleteServerLogoResponse;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): DeleteServerLogoResponse;
    static equals(a: DeleteServerLogoResponse | PlainMessage<DeleteServerLogoResponse> | undefined, b: DeleteServerLogoResponse | PlainMessage<DeleteServerLogoResponse> | undefined): boolean;
}
/**
 * Request to upload and set the public server banner.
 *
 * @generated from message chatto.admin.v1.UploadServerBannerRequest
 */
export declare class UploadServerBannerRequest extends Message<UploadServerBannerRequest> {
    /**
     * Image payload. The server validates, resizes, and stores a WebP banner.
     *
     * @generated from field: chatto.api.v1.ImageUpload image = 4;
     */
    image?: ImageUpload;
    constructor(data?: PartialMessage<UploadServerBannerRequest>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.UploadServerBannerRequest";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): UploadServerBannerRequest;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): UploadServerBannerRequest;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): UploadServerBannerRequest;
    static equals(a: UploadServerBannerRequest | PlainMessage<UploadServerBannerRequest> | undefined, b: UploadServerBannerRequest | PlainMessage<UploadServerBannerRequest> | undefined): boolean;
}
/**
 * Result of uploading the public server banner.
 *
 * @generated from message chatto.admin.v1.UploadServerBannerResponse
 */
export declare class UploadServerBannerResponse extends Message<UploadServerBannerResponse> {
    /**
     * Updated public server profile and branding.
     *
     * @generated from field: chatto.api.v1.ServerPublicProfile public_profile = 2;
     */
    publicProfile?: ServerPublicProfile;
    constructor(data?: PartialMessage<UploadServerBannerResponse>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.UploadServerBannerResponse";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): UploadServerBannerResponse;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): UploadServerBannerResponse;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): UploadServerBannerResponse;
    static equals(a: UploadServerBannerResponse | PlainMessage<UploadServerBannerResponse> | undefined, b: UploadServerBannerResponse | PlainMessage<UploadServerBannerResponse> | undefined): boolean;
}
/**
 * Request to clear the public server banner.
 *
 * @generated from message chatto.admin.v1.DeleteServerBannerRequest
 */
export declare class DeleteServerBannerRequest extends Message<DeleteServerBannerRequest> {
    constructor(data?: PartialMessage<DeleteServerBannerRequest>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.DeleteServerBannerRequest";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): DeleteServerBannerRequest;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): DeleteServerBannerRequest;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): DeleteServerBannerRequest;
    static equals(a: DeleteServerBannerRequest | PlainMessage<DeleteServerBannerRequest> | undefined, b: DeleteServerBannerRequest | PlainMessage<DeleteServerBannerRequest> | undefined): boolean;
}
/**
 * Result of clearing the public server banner.
 *
 * @generated from message chatto.admin.v1.DeleteServerBannerResponse
 */
export declare class DeleteServerBannerResponse extends Message<DeleteServerBannerResponse> {
    /**
     * Updated public server profile and branding.
     *
     * @generated from field: chatto.api.v1.ServerPublicProfile public_profile = 2;
     */
    publicProfile?: ServerPublicProfile;
    constructor(data?: PartialMessage<DeleteServerBannerResponse>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.DeleteServerBannerResponse";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): DeleteServerBannerResponse;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): DeleteServerBannerResponse;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): DeleteServerBannerResponse;
    static equals(a: DeleteServerBannerResponse | PlainMessage<DeleteServerBannerResponse> | undefined, b: DeleteServerBannerResponse | PlainMessage<DeleteServerBannerResponse> | undefined): boolean;
}
/**
 * Request for server security configuration.
 *
 * @generated from message chatto.admin.v1.GetServerSecurityConfigRequest
 */
export declare class GetServerSecurityConfigRequest extends Message<GetServerSecurityConfigRequest> {
    constructor(data?: PartialMessage<GetServerSecurityConfigRequest>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.GetServerSecurityConfigRequest";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): GetServerSecurityConfigRequest;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): GetServerSecurityConfigRequest;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): GetServerSecurityConfigRequest;
    static equals(a: GetServerSecurityConfigRequest | PlainMessage<GetServerSecurityConfigRequest> | undefined, b: GetServerSecurityConfigRequest | PlainMessage<GetServerSecurityConfigRequest> | undefined): boolean;
}
/**
 * Security-sensitive server configuration. The caller must be allowed to
 * manage server configuration.
 *
 * @generated from message chatto.admin.v1.GetServerSecurityConfigResponse
 */
export declare class GetServerSecurityConfigResponse extends Message<GetServerSecurityConfigResponse> {
    /**
     * Blocked usernames. Entries are normalized by the server.
     *
     * @generated from field: repeated string blocked_usernames = 1;
     */
    blockedUsernames: string[];
    constructor(data?: PartialMessage<GetServerSecurityConfigResponse>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.GetServerSecurityConfigResponse";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): GetServerSecurityConfigResponse;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): GetServerSecurityConfigResponse;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): GetServerSecurityConfigResponse;
    static equals(a: GetServerSecurityConfigResponse | PlainMessage<GetServerSecurityConfigResponse> | undefined, b: GetServerSecurityConfigResponse | PlainMessage<GetServerSecurityConfigResponse> | undefined): boolean;
}
/**
 * Request to update the server blocked-username list.
 *
 * @generated from message chatto.admin.v1.UpdateBlockedUsernamesRequest
 */
export declare class UpdateBlockedUsernamesRequest extends Message<UpdateBlockedUsernamesRequest> {
    /**
     * Blocked usernames. Empty entries are ignored and entries are normalized by
     * the server.
     *
     * @generated from field: repeated string blocked_usernames = 1;
     */
    blockedUsernames: string[];
    constructor(data?: PartialMessage<UpdateBlockedUsernamesRequest>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.UpdateBlockedUsernamesRequest";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): UpdateBlockedUsernamesRequest;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): UpdateBlockedUsernamesRequest;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): UpdateBlockedUsernamesRequest;
    static equals(a: UpdateBlockedUsernamesRequest | PlainMessage<UpdateBlockedUsernamesRequest> | undefined, b: UpdateBlockedUsernamesRequest | PlainMessage<UpdateBlockedUsernamesRequest> | undefined): boolean;
}
/**
 * Result of updating the server blocked-username list.
 *
 * @generated from message chatto.admin.v1.UpdateBlockedUsernamesResponse
 */
export declare class UpdateBlockedUsernamesResponse extends Message<UpdateBlockedUsernamesResponse> {
    /**
     * Effective blocked usernames after the update.
     *
     * @generated from field: repeated string blocked_usernames = 1;
     */
    blockedUsernames: string[];
    constructor(data?: PartialMessage<UpdateBlockedUsernamesResponse>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.UpdateBlockedUsernamesResponse";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): UpdateBlockedUsernamesResponse;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): UpdateBlockedUsernamesResponse;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): UpdateBlockedUsernamesResponse;
    static equals(a: UpdateBlockedUsernamesResponse | PlainMessage<UpdateBlockedUsernamesResponse> | undefined, b: UpdateBlockedUsernamesResponse | PlainMessage<UpdateBlockedUsernamesResponse> | undefined): boolean;
}
//# sourceMappingURL=server_pb.d.ts.map