import type { BinaryReadOptions, FieldList, JsonReadOptions, JsonValue, PartialMessage, PlainMessage } from "@bufbuild/protobuf";
import { Message, proto3, Timestamp } from "@bufbuild/protobuf";
/**
 * Filter for owner/auditor event-log inspection.
 *
 * @generated from message chatto.admin.v1.AdminEventLogFilter
 */
export declare class AdminEventLogFilter extends Message<AdminEventLogFilter> {
    /**
     * Event oneof payload type, such as MessagePostedEvent.
     *
     * @generated from field: string event_type = 1;
     */
    eventType: string;
    /**
     * Actor user ID.
     *
     * @generated from field: string actor_id = 2;
     */
    actorId: string;
    /**
     * Inclusive lower creation timestamp bound.
     *
     * @generated from field: google.protobuf.Timestamp created_at_from = 3;
     */
    createdAtFrom?: Timestamp;
    /**
     * Inclusive upper creation timestamp bound.
     *
     * @generated from field: google.protobuf.Timestamp created_at_to = 4;
     */
    createdAtTo?: Timestamp;
    constructor(data?: PartialMessage<AdminEventLogFilter>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.AdminEventLogFilter";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): AdminEventLogFilter;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): AdminEventLogFilter;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): AdminEventLogFilter;
    static equals(a: AdminEventLogFilter | PlainMessage<AdminEventLogFilter> | undefined, b: AdminEventLogFilter | PlainMessage<AdminEventLogFilter> | undefined): boolean;
}
/**
 * Request to list durable EVT entries newest-first.
 *
 * @generated from message chatto.admin.v1.ListEventsRequest
 */
export declare class ListEventsRequest extends Message<ListEventsRequest> {
    /**
     * Maximum entries to return. The server clamps this to its diagnostic limit.
     *
     * @generated from field: int32 limit = 1;
     */
    limit: number;
    /**
     * Exclusive sequence cursor. Returned entries are older than this sequence.
     *
     * @generated from field: optional string before = 2;
     */
    before?: string;
    /**
     * Optional filter. Filtered scans inspect a bounded window per request.
     *
     * @generated from field: chatto.admin.v1.AdminEventLogFilter filter = 3;
     */
    filter?: AdminEventLogFilter;
    constructor(data?: PartialMessage<ListEventsRequest>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.ListEventsRequest";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): ListEventsRequest;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): ListEventsRequest;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): ListEventsRequest;
    static equals(a: ListEventsRequest | PlainMessage<ListEventsRequest> | undefined, b: ListEventsRequest | PlainMessage<ListEventsRequest> | undefined): boolean;
}
/**
 * Newest-first page of durable EVT entries.
 *
 * @generated from message chatto.admin.v1.ListEventsResponse
 */
export declare class ListEventsResponse extends Message<ListEventsResponse> {
    /**
     * Event-log rows.
     *
     * @generated from field: repeated chatto.admin.v1.AdminEventLogEntry entries = 1;
     */
    entries: AdminEventLogEntry[];
    /**
     * Whether older rows may be fetched with end_cursor.
     *
     * @generated from field: bool has_older = 2;
     */
    hasOlder: boolean;
    /**
     * Sequence cursor for loading older rows.
     *
     * @generated from field: optional string end_cursor = 3;
     */
    endCursor?: string;
    /**
     * Total EVT message count reported by JetStream.
     *
     * @generated from field: int64 total_count = 4;
     */
    totalCount: bigint;
    /**
     * Number of stream sequences inspected while building this page.
     *
     * @generated from field: int32 scanned_count = 5;
     */
    scannedCount: number;
    /**
     * Maximum number of stream sequences inspected for this page.
     *
     * @generated from field: int32 scan_limit = 6;
     */
    scanLimit: number;
    /**
     * True when a filtered request reached scan_limit before finding a full page.
     *
     * @generated from field: bool scan_limited = 7;
     */
    scanLimited: boolean;
    constructor(data?: PartialMessage<ListEventsResponse>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.ListEventsResponse";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): ListEventsResponse;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): ListEventsResponse;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): ListEventsResponse;
    static equals(a: ListEventsResponse | PlainMessage<ListEventsResponse> | undefined, b: ListEventsResponse | PlainMessage<ListEventsResponse> | undefined): boolean;
}
/**
 * Request to list filterable event types.
 *
 * @generated from message chatto.admin.v1.ListEventTypesRequest
 */
export declare class ListEventTypesRequest extends Message<ListEventTypesRequest> {
    constructor(data?: PartialMessage<ListEventTypesRequest>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.ListEventTypesRequest";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): ListEventTypesRequest;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): ListEventTypesRequest;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): ListEventTypesRequest;
    static equals(a: ListEventTypesRequest | PlainMessage<ListEventTypesRequest> | undefined, b: ListEventTypesRequest | PlainMessage<ListEventTypesRequest> | undefined): boolean;
}
/**
 * Finite snapshot of event types accepted by event-log filters.
 *
 * @generated from message chatto.admin.v1.ListEventTypesResponse
 */
export declare class ListEventTypesResponse extends Message<ListEventTypesResponse> {
    /**
     * Sorted event type names.
     *
     * @generated from field: repeated string event_types = 1;
     */
    eventTypes: string[];
    constructor(data?: PartialMessage<ListEventTypesResponse>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.ListEventTypesResponse";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): ListEventTypesResponse;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): ListEventTypesResponse;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): ListEventTypesResponse;
    static equals(a: ListEventTypesResponse | PlainMessage<ListEventTypesResponse> | undefined, b: ListEventTypesResponse | PlainMessage<ListEventTypesResponse> | undefined): boolean;
}
/**
 * Request to read one durable EVT entry by stream sequence.
 *
 * @generated from message chatto.admin.v1.GetEventRequest
 */
export declare class GetEventRequest extends Message<GetEventRequest> {
    /**
     * Required EVT stream sequence.
     *
     * @generated from field: string sequence = 1;
     */
    sequence: string;
    constructor(data?: PartialMessage<GetEventRequest>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.GetEventRequest";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): GetEventRequest;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): GetEventRequest;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): GetEventRequest;
    static equals(a: GetEventRequest | PlainMessage<GetEventRequest> | undefined, b: GetEventRequest | PlainMessage<GetEventRequest> | undefined): boolean;
}
/**
 * Result of reading one durable EVT entry.
 *
 * @generated from message chatto.admin.v1.GetEventResponse
 */
export declare class GetEventResponse extends Message<GetEventResponse> {
    /**
     * Requested event-log entry.
     *
     * @generated from field: chatto.admin.v1.AdminEventLogEntry entry = 1;
     */
    entry?: AdminEventLogEntry;
    constructor(data?: PartialMessage<GetEventResponse>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.GetEventResponse";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): GetEventResponse;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): GetEventResponse;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): GetEventResponse;
    static equals(a: GetEventResponse | PlainMessage<GetEventResponse> | undefined, b: GetEventResponse | PlainMessage<GetEventResponse> | undefined): boolean;
}
/**
 * One durable EVT entry decoded for operator inspection.
 *
 * @generated from message chatto.admin.v1.AdminEventLogEntry
 */
export declare class AdminEventLogEntry extends Message<AdminEventLogEntry> {
    /**
     * EVT stream sequence.
     *
     * @generated from field: string sequence = 1;
     */
    sequence: string;
    /**
     * NATS subject.
     *
     * @generated from field: string subject = 2;
     */
    subject: string;
    /**
     * Aggregate type parsed from the subject.
     *
     * @generated from field: string aggregate_type = 3;
     */
    aggregateType: string;
    /**
     * Aggregate ID parsed from the subject.
     *
     * @generated from field: string aggregate_id = 4;
     */
    aggregateId: string;
    /**
     * Event oneof payload type, or decode-error when decoding failed.
     *
     * @generated from field: string event_type = 5;
     */
    eventType: string;
    /**
     * Durable event ID.
     *
     * @generated from field: string event_id = 6;
     */
    eventId: string;
    /**
     * Actor user ID stored on the event.
     *
     * @generated from field: string actor_id = 7;
     */
    actorId: string;
    /**
     * Event creation timestamp.
     *
     * @generated from field: google.protobuf.Timestamp created_at = 8;
     */
    createdAt?: Timestamp;
    /**
     * Pretty-printed JSON representation of the event payload.
     *
     * @generated from field: string payload_json = 9;
     */
    payloadJson: string;
    constructor(data?: PartialMessage<AdminEventLogEntry>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.AdminEventLogEntry";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): AdminEventLogEntry;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): AdminEventLogEntry;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): AdminEventLogEntry;
    static equals(a: AdminEventLogEntry | PlainMessage<AdminEventLogEntry> | undefined, b: AdminEventLogEntry | PlainMessage<AdminEventLogEntry> | undefined): boolean;
}
//# sourceMappingURL=event_log_pb.d.ts.map