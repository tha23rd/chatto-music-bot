import type { BinaryReadOptions, FieldList, JsonReadOptions, JsonValue, PartialMessage, PlainMessage } from "@bufbuild/protobuf";
import { Message, proto3 } from "@bufbuild/protobuf";
import { ServerLogin, ServerPublicProfile } from "../../api/v1/server_pb.js";
/**
 * Request for public server metadata.
 *
 * @generated from message chatto.discovery.v1.GetServerRequest
 */
export declare class GetServerRequest extends Message<GetServerRequest> {
    constructor(data?: PartialMessage<GetServerRequest>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.discovery.v1.GetServerRequest";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): GetServerRequest;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): GetServerRequest;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): GetServerRequest;
    static equals(a: GetServerRequest | PlainMessage<GetServerRequest> | undefined, b: GetServerRequest | PlainMessage<GetServerRequest> | undefined): boolean;
}
/**
 * Public metadata clients need before they can authenticate or render the
 * initial server view.
 *
 * @generated from message chatto.discovery.v1.GetServerResponse
 */
export declare class GetServerResponse extends Message<GetServerResponse> {
    /**
     * Public server profile and branding.
     *
     * @generated from field: chatto.api.v1.ServerPublicProfile profile = 1;
     */
    profile?: ServerPublicProfile;
    /**
     * Login and registration options.
     *
     * @generated from field: chatto.api.v1.ServerLogin login = 2;
     */
    login?: ServerLogin;
    /**
     * Protocol support and bundled-web-client compatibility metadata.
     *
     * @generated from field: chatto.discovery.v1.ServerCompatibility compatibility = 3;
     */
    compatibility?: ServerCompatibility;
    constructor(data?: PartialMessage<GetServerResponse>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.discovery.v1.GetServerResponse";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): GetServerResponse;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): GetServerResponse;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): GetServerResponse;
    static equals(a: GetServerResponse | PlainMessage<GetServerResponse> | undefined, b: GetServerResponse | PlainMessage<GetServerResponse> | undefined): boolean;
}
/**
 * Machine-readable compatibility metadata for clients connecting to this
 * server.
 *
 * Capability keys describe protocol contracts rather than server
 * configuration or the authenticated viewer's permissions. Clients should
 * ignore unknown keys. An absent minimum web-client version means the server
 * has not declared a lower bound for the bundled Chatto web client.
 *
 * @generated from message chatto.discovery.v1.ServerCompatibility
 */
export declare class ServerCompatibility extends Message<ServerCompatibility> {
    /**
     * Stable protocol capability keys supported by this server. Current keys:
     * `chatto.discovery.v1`, `chatto.auth.v1`, `chatto.api.v1`,
     * `chatto.admin.v1`, `chatto.api.message-search.v1`,
     * `chatto.api.room-manager-member-reads.v1`, `chatto.realtime.v1`,
     * `chatto.realtime.projection.v1`, and `chatto.role-colors.v1`.
     *
     * @generated from field: repeated string protocol_capabilities = 1;
     */
    protocolCapabilities: string[];
    /**
     * Oldest bundled Chatto web-client version this server supports, when a
     * lower bound is required. Third-party clients should use capabilities.
     *
     * @generated from field: optional string minimum_web_client_version = 2;
     */
    minimumWebClientVersion?: string;
    constructor(data?: PartialMessage<ServerCompatibility>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.discovery.v1.ServerCompatibility";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): ServerCompatibility;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): ServerCompatibility;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): ServerCompatibility;
    static equals(a: ServerCompatibility | PlainMessage<ServerCompatibility> | undefined, b: ServerCompatibility | PlainMessage<ServerCompatibility> | undefined): boolean;
}
//# sourceMappingURL=server_pb.d.ts.map