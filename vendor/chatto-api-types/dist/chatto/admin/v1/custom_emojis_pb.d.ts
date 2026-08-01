import type { BinaryReadOptions, FieldList, JsonReadOptions, JsonValue, PartialMessage, PlainMessage } from "@bufbuild/protobuf";
import { Message, proto3 } from "@bufbuild/protobuf";
import { ImageUpload } from "../../api/v1/common_pb.js";
import { CustomEmoji } from "../../api/v1/custom_emojis_pb.js";
/**
 * Request to create a new custom emoji from an uploaded image.
 *
 * @generated from message chatto.admin.v1.CreateCustomEmojiRequest
 */
export declare class CreateCustomEmojiRequest extends Message<CreateCustomEmojiRequest> {
    /**
     * Required. Shortcode name, unique across the server catalog and distinct
     * from the built-in gemoji vocabulary. Lowercase letters, digits, and
     * underscores are recommended; validated further by the server.
     *
     * @generated from field: string name = 1;
     */
    name: string;
    /**
     * Required. The source image to process into the emoji (resized to a small
     * square WebP; animated GIFs are preserved as animated WebP).
     *
     * @generated from field: chatto.api.v1.ImageUpload image = 2;
     */
    image?: ImageUpload;
    constructor(data?: PartialMessage<CreateCustomEmojiRequest>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.CreateCustomEmojiRequest";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): CreateCustomEmojiRequest;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): CreateCustomEmojiRequest;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): CreateCustomEmojiRequest;
    static equals(a: CreateCustomEmojiRequest | PlainMessage<CreateCustomEmojiRequest> | undefined, b: CreateCustomEmojiRequest | PlainMessage<CreateCustomEmojiRequest> | undefined): boolean;
}
/**
 * Result of creating a custom emoji.
 *
 * @generated from message chatto.admin.v1.CreateCustomEmojiResponse
 */
export declare class CreateCustomEmojiResponse extends Message<CreateCustomEmojiResponse> {
    /**
     * The newly created custom emoji.
     *
     * @generated from field: chatto.api.v1.CustomEmoji emoji = 1;
     */
    emoji?: CustomEmoji;
    constructor(data?: PartialMessage<CreateCustomEmojiResponse>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.CreateCustomEmojiResponse";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): CreateCustomEmojiResponse;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): CreateCustomEmojiResponse;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): CreateCustomEmojiResponse;
    static equals(a: CreateCustomEmojiResponse | PlainMessage<CreateCustomEmojiResponse> | undefined, b: CreateCustomEmojiResponse | PlainMessage<CreateCustomEmojiResponse> | undefined): boolean;
}
/**
 * Request to delete a custom emoji by ID.
 *
 * @generated from message chatto.admin.v1.DeleteCustomEmojiRequest
 */
export declare class DeleteCustomEmojiRequest extends Message<DeleteCustomEmojiRequest> {
    /**
     * Required. Custom emoji identifier to delete.
     *
     * @generated from field: string id = 1;
     */
    id: string;
    constructor(data?: PartialMessage<DeleteCustomEmojiRequest>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.DeleteCustomEmojiRequest";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): DeleteCustomEmojiRequest;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): DeleteCustomEmojiRequest;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): DeleteCustomEmojiRequest;
    static equals(a: DeleteCustomEmojiRequest | PlainMessage<DeleteCustomEmojiRequest> | undefined, b: DeleteCustomEmojiRequest | PlainMessage<DeleteCustomEmojiRequest> | undefined): boolean;
}
/**
 * Result of deleting a custom emoji.
 *
 * @generated from message chatto.admin.v1.DeleteCustomEmojiResponse
 */
export declare class DeleteCustomEmojiResponse extends Message<DeleteCustomEmojiResponse> {
    constructor(data?: PartialMessage<DeleteCustomEmojiResponse>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.DeleteCustomEmojiResponse";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): DeleteCustomEmojiResponse;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): DeleteCustomEmojiResponse;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): DeleteCustomEmojiResponse;
    static equals(a: DeleteCustomEmojiResponse | PlainMessage<DeleteCustomEmojiResponse> | undefined, b: DeleteCustomEmojiResponse | PlainMessage<DeleteCustomEmojiResponse> | undefined): boolean;
}
/**
 * Request to list all custom emojis for administrative management.
 *
 * @generated from message chatto.admin.v1.ListCustomEmojisRequest
 */
export declare class ListCustomEmojisRequest extends Message<ListCustomEmojisRequest> {
    constructor(data?: PartialMessage<ListCustomEmojisRequest>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.ListCustomEmojisRequest";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): ListCustomEmojisRequest;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): ListCustomEmojisRequest;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): ListCustomEmojisRequest;
    static equals(a: ListCustomEmojisRequest | PlainMessage<ListCustomEmojisRequest> | undefined, b: ListCustomEmojisRequest | PlainMessage<ListCustomEmojisRequest> | undefined): boolean;
}
/**
 * Response carrying the full server custom emoji catalog.
 *
 * @generated from message chatto.admin.v1.ListCustomEmojisResponse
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
    static readonly typeName = "chatto.admin.v1.ListCustomEmojisResponse";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): ListCustomEmojisResponse;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): ListCustomEmojisResponse;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): ListCustomEmojisResponse;
    static equals(a: ListCustomEmojisResponse | PlainMessage<ListCustomEmojisResponse> | undefined, b: ListCustomEmojisResponse | PlainMessage<ListCustomEmojisResponse> | undefined): boolean;
}
//# sourceMappingURL=custom_emojis_pb.d.ts.map