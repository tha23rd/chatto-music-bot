import type { BinaryReadOptions, FieldList, JsonReadOptions, JsonValue, PartialMessage, PlainMessage } from "@bufbuild/protobuf";
import { Message, proto3 } from "@bufbuild/protobuf";
/**
 * A server-wide soundboard sound: a short audio clip uploaded by an admin that
 * any member connected to a room's voice call can play so that every joined
 * participant hears it. The catalog is shared by the whole server; there are no
 * per-user or per-room sound sets. See FDR-903.
 *
 * @generated from message chatto.api.v1.Sound
 */
export declare class Sound extends Message<Sound> {
    /**
     * Sound identifier (NanoID).
     *
     * @generated from field: string id = 1;
     */
    id: string;
    /**
     * Display name, e.g. "airhorn".
     *
     * @generated from field: string name = 2;
     */
    name: string;
    /**
     * Absolute or root-relative URL that serves the audio clip bytes. Clients
     * fetch this to publish the clip into the LiveKit call.
     *
     * @generated from field: string url = 3;
     */
    url: string;
    /**
     * Optional emoji icon shown on the soundboard button (unicode or custom
     * emoji shortcode). Empty when the sound has no icon.
     *
     * @generated from field: string emoji = 4;
     */
    emoji: string;
    /**
     * Default playback volume in the range [0, 1]. Listeners can further scale
     * this with a personal soundboard volume control.
     *
     * @generated from field: float volume = 5;
     */
    volume: number;
    /**
     * User ID of the admin who created the sound.
     *
     * @generated from field: string created_by = 6;
     */
    createdBy: string;
    /**
     * Creation time in Unix milliseconds.
     *
     * @generated from field: int64 created_at_ms = 7;
     */
    createdAtMs: bigint;
    /**
     * Clip duration in milliseconds when known, for display. Zero when unknown.
     *
     * @generated from field: int64 duration_ms = 8;
     */
    durationMs: bigint;
    constructor(data?: PartialMessage<Sound>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.api.v1.Sound";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): Sound;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): Sound;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): Sound;
    static equals(a: Sound | PlainMessage<Sound> | undefined, b: Sound | PlainMessage<Sound> | undefined): boolean;
}
/**
 * Request to list all soundboard sounds defined on the server.
 *
 * @generated from message chatto.api.v1.ListSoundsRequest
 */
export declare class ListSoundsRequest extends Message<ListSoundsRequest> {
    constructor(data?: PartialMessage<ListSoundsRequest>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.api.v1.ListSoundsRequest";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): ListSoundsRequest;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): ListSoundsRequest;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): ListSoundsRequest;
    static equals(a: ListSoundsRequest | PlainMessage<ListSoundsRequest> | undefined, b: ListSoundsRequest | PlainMessage<ListSoundsRequest> | undefined): boolean;
}
/**
 * Response carrying the full server soundboard catalog.
 *
 * @generated from message chatto.api.v1.ListSoundsResponse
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
    static readonly typeName = "chatto.api.v1.ListSoundsResponse";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): ListSoundsResponse;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): ListSoundsResponse;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): ListSoundsResponse;
    static equals(a: ListSoundsResponse | PlainMessage<ListSoundsResponse> | undefined, b: ListSoundsResponse | PlainMessage<ListSoundsResponse> | undefined): boolean;
}
//# sourceMappingURL=soundboard_pb.d.ts.map