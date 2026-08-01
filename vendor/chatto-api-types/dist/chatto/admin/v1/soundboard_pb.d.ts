import type { BinaryReadOptions, FieldList, JsonReadOptions, JsonValue, PartialMessage, PlainMessage } from "@bufbuild/protobuf";
import { Message, proto3 } from "@bufbuild/protobuf";
import { AudioUpload } from "../../api/v1/common_pb.js";
import { Sound } from "../../api/v1/soundboard_pb.js";
/**
 * Request to create a new soundboard sound from an uploaded audio clip.
 *
 * @generated from message chatto.admin.v1.CreateSoundRequest
 */
export declare class CreateSoundRequest extends Message<CreateSoundRequest> {
    /**
     * Required. Display name for the sound, 1-64 characters.
     *
     * @generated from field: string name = 1;
     */
    name: string;
    /**
     * Required. The source audio clip. The server validates format, size, and
     * stores the clip as-is; clients decode it for playback.
     *
     * @generated from field: chatto.api.v1.AudioUpload audio = 2;
     */
    audio?: AudioUpload;
    /**
     * Optional emoji icon (unicode or custom emoji shortcode) for the button.
     *
     * @generated from field: string emoji = 3;
     */
    emoji: string;
    /**
     * Optional default playback volume in [0, 1]. Defaults to 1 when zero/unset.
     *
     * @generated from field: float volume = 4;
     */
    volume: number;
    constructor(data?: PartialMessage<CreateSoundRequest>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.CreateSoundRequest";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): CreateSoundRequest;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): CreateSoundRequest;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): CreateSoundRequest;
    static equals(a: CreateSoundRequest | PlainMessage<CreateSoundRequest> | undefined, b: CreateSoundRequest | PlainMessage<CreateSoundRequest> | undefined): boolean;
}
/**
 * Result of creating a soundboard sound.
 *
 * @generated from message chatto.admin.v1.CreateSoundResponse
 */
export declare class CreateSoundResponse extends Message<CreateSoundResponse> {
    /**
     * The newly created sound.
     *
     * @generated from field: chatto.api.v1.Sound sound = 1;
     */
    sound?: Sound;
    constructor(data?: PartialMessage<CreateSoundResponse>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.CreateSoundResponse";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): CreateSoundResponse;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): CreateSoundResponse;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): CreateSoundResponse;
    static equals(a: CreateSoundResponse | PlainMessage<CreateSoundResponse> | undefined, b: CreateSoundResponse | PlainMessage<CreateSoundResponse> | undefined): boolean;
}
/**
 * Request to delete a soundboard sound by ID.
 *
 * @generated from message chatto.admin.v1.DeleteSoundRequest
 */
export declare class DeleteSoundRequest extends Message<DeleteSoundRequest> {
    /**
     * Required. Sound identifier to delete.
     *
     * @generated from field: string id = 1;
     */
    id: string;
    constructor(data?: PartialMessage<DeleteSoundRequest>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.DeleteSoundRequest";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): DeleteSoundRequest;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): DeleteSoundRequest;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): DeleteSoundRequest;
    static equals(a: DeleteSoundRequest | PlainMessage<DeleteSoundRequest> | undefined, b: DeleteSoundRequest | PlainMessage<DeleteSoundRequest> | undefined): boolean;
}
/**
 * Result of deleting a soundboard sound.
 *
 * @generated from message chatto.admin.v1.DeleteSoundResponse
 */
export declare class DeleteSoundResponse extends Message<DeleteSoundResponse> {
    constructor(data?: PartialMessage<DeleteSoundResponse>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.DeleteSoundResponse";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): DeleteSoundResponse;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): DeleteSoundResponse;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): DeleteSoundResponse;
    static equals(a: DeleteSoundResponse | PlainMessage<DeleteSoundResponse> | undefined, b: DeleteSoundResponse | PlainMessage<DeleteSoundResponse> | undefined): boolean;
}
/**
 * Request to list all soundboard sounds for administrative management.
 *
 * @generated from message chatto.admin.v1.ListSoundsRequest
 */
export declare class ListSoundsRequest extends Message<ListSoundsRequest> {
    constructor(data?: PartialMessage<ListSoundsRequest>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.ListSoundsRequest";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): ListSoundsRequest;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): ListSoundsRequest;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): ListSoundsRequest;
    static equals(a: ListSoundsRequest | PlainMessage<ListSoundsRequest> | undefined, b: ListSoundsRequest | PlainMessage<ListSoundsRequest> | undefined): boolean;
}
/**
 * Response carrying the full server soundboard catalog.
 *
 * @generated from message chatto.admin.v1.ListSoundsResponse
 */
export declare class ListSoundsResponse extends Message<ListSoundsResponse> {
    /**
     * All sounds, ordered by name.
     *
     * @generated from field: repeated chatto.api.v1.Sound sounds = 1;
     */
    sounds: Sound[];
    constructor(data?: PartialMessage<ListSoundsResponse>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.ListSoundsResponse";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): ListSoundsResponse;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): ListSoundsResponse;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): ListSoundsResponse;
    static equals(a: ListSoundsResponse | PlainMessage<ListSoundsResponse> | undefined, b: ListSoundsResponse | PlainMessage<ListSoundsResponse> | undefined): boolean;
}
//# sourceMappingURL=soundboard_pb.d.ts.map