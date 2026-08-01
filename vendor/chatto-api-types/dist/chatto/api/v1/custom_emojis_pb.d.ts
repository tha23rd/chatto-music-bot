import type { BinaryReadOptions, FieldList, JsonReadOptions, JsonValue, PartialMessage, PlainMessage } from "@bufbuild/protobuf";
import { Message, proto3 } from "@bufbuild/protobuf";
/**
 * A server-wide custom emoji: a named image shortcode uploaded by an admin and
 * usable as a message reaction. The `name` is unique across the server catalog
 * and distinct from the built-in gemoji vocabulary, so clients can resolve an
 * unknown reaction shortcode to a custom emoji by name.
 *
 * @generated from message chatto.api.v1.CustomEmoji
 */
export declare class CustomEmoji extends Message<CustomEmoji> {
    /**
     * Custom emoji identifier (NanoID).
     *
     * @generated from field: string id = 1;
     */
    id: string;
    /**
     * Shortcode name, e.g. "partyparrot".
     *
     * @generated from field: string name = 2;
     */
    name: string;
    /**
     * Absolute or root-relative URL that renders the emoji image.
     *
     * @generated from field: string url = 3;
     */
    url: string;
    /**
     * User ID of the admin who created the emoji.
     *
     * @generated from field: string created_by = 4;
     */
    createdBy: string;
    /**
     * Creation time in Unix milliseconds.
     *
     * @generated from field: int64 created_at_ms = 5;
     */
    createdAtMs: bigint;
    constructor(data?: PartialMessage<CustomEmoji>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.api.v1.CustomEmoji";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): CustomEmoji;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): CustomEmoji;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): CustomEmoji;
    static equals(a: CustomEmoji | PlainMessage<CustomEmoji> | undefined, b: CustomEmoji | PlainMessage<CustomEmoji> | undefined): boolean;
}
/**
 * Request to list all custom emojis defined on the server.
 *
 * @generated from message chatto.api.v1.ListCustomEmojisRequest
 */
export declare class ListCustomEmojisRequest extends Message<ListCustomEmojisRequest> {
    constructor(data?: PartialMessage<ListCustomEmojisRequest>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.api.v1.ListCustomEmojisRequest";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): ListCustomEmojisRequest;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): ListCustomEmojisRequest;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): ListCustomEmojisRequest;
    static equals(a: ListCustomEmojisRequest | PlainMessage<ListCustomEmojisRequest> | undefined, b: ListCustomEmojisRequest | PlainMessage<ListCustomEmojisRequest> | undefined): boolean;
}
/**
 * Response carrying the full server custom emoji catalog.
 *
 * @generated from message chatto.api.v1.ListCustomEmojisResponse
 */
export declare class ListCustomEmojisResponse extends Message<ListCustomEmojisResponse> {
    /**
     * All custom emojis, ordered by name.
     *
     * @generated from field: repeated chatto.api.v1.CustomEmoji emojis = 1;
     */
    emojis: CustomEmoji[];
    constructor(data?: PartialMessage<ListCustomEmojisResponse>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.api.v1.ListCustomEmojisResponse";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): ListCustomEmojisResponse;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): ListCustomEmojisResponse;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): ListCustomEmojisResponse;
    static equals(a: ListCustomEmojisResponse | PlainMessage<ListCustomEmojisResponse> | undefined, b: ListCustomEmojisResponse | PlainMessage<ListCustomEmojisResponse> | undefined): boolean;
}
//# sourceMappingURL=custom_emojis_pb.d.ts.map