import type { BinaryReadOptions, FieldList, JsonReadOptions, JsonValue, PartialMessage, PlainMessage } from "@bufbuild/protobuf";
import { Message, proto3, Timestamp } from "@bufbuild/protobuf";
/**
 * Operator-facing state for the elected asset cleanup worker.
 *
 * @generated from enum chatto.admin.v1.AdminAssetCleanupHealth
 */
export declare enum AdminAssetCleanupHealth {
    /**
     * @generated from enum value: ADMIN_ASSET_CLEANUP_HEALTH_UNSPECIFIED = 0;
     */
    UNSPECIFIED = 0,
    /**
     * @generated from enum value: ADMIN_ASSET_CLEANUP_HEALTH_INACTIVE = 1;
     */
    INACTIVE = 1,
    /**
     * @generated from enum value: ADMIN_ASSET_CLEANUP_HEALTH_INITIALIZING = 2;
     */
    INITIALIZING = 2,
    /**
     * @generated from enum value: ADMIN_ASSET_CLEANUP_HEALTH_HEALTHY = 3;
     */
    HEALTHY = 3,
    /**
     * @generated from enum value: ADMIN_ASSET_CLEANUP_HEALTH_RETRYING = 4;
     */
    RETRYING = 4,
    /**
     * @generated from enum value: ADMIN_ASSET_CLEANUP_HEALTH_STALLED = 5;
     */
    STALLED = 5,
    /**
     * Cleanup diagnostics could not be read; other system diagnostics remain valid.
     *
     * @generated from enum value: ADMIN_ASSET_CLEANUP_HEALTH_UNAVAILABLE = 6;
     */
    UNAVAILABLE = 6
}
/**
 * Request to read owner-only server diagnostics.
 *
 * @generated from message chatto.admin.v1.GetSystemInfoRequest
 */
export declare class GetSystemInfoRequest extends Message<GetSystemInfoRequest> {
    constructor(data?: PartialMessage<GetSystemInfoRequest>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.GetSystemInfoRequest";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): GetSystemInfoRequest;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): GetSystemInfoRequest;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): GetSystemInfoRequest;
    static equals(a: GetSystemInfoRequest | PlainMessage<GetSystemInfoRequest> | undefined, b: GetSystemInfoRequest | PlainMessage<GetSystemInfoRequest> | undefined): boolean;
}
/**
 * Owner-only operational diagnostics for the Chatto server.
 *
 * @generated from message chatto.admin.v1.GetSystemInfoResponse
 */
export declare class GetSystemInfoResponse extends Message<GetSystemInfoResponse> {
    /**
     * Broker connection, account, and JetStream state.
     *
     * @generated from field: chatto.admin.v1.AdminSystemInfo system_info = 1;
     */
    systemInfo?: AdminSystemInfo;
    /**
     * Event-sourced projection health and memory estimates.
     *
     * @generated from field: repeated chatto.admin.v1.AdminProjectionState projections = 2;
     */
    projections: AdminProjectionState[];
    /**
     * Recoverable physical deletion worker health.
     *
     * @generated from field: chatto.admin.v1.AdminAssetCleanupStatus asset_cleanup = 3;
     */
    assetCleanup?: AdminAssetCleanupStatus;
    constructor(data?: PartialMessage<GetSystemInfoResponse>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.GetSystemInfoResponse";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): GetSystemInfoResponse;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): GetSystemInfoResponse;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): GetSystemInfoResponse;
    static equals(a: GetSystemInfoResponse | PlainMessage<GetSystemInfoResponse> | undefined, b: GetSystemInfoResponse | PlainMessage<GetSystemInfoResponse> | undefined): boolean;
}
/**
 * Current health of recoverable message-owned asset deletion.
 *
 * @generated from message chatto.admin.v1.AdminAssetCleanupStatus
 */
export declare class AdminAssetCleanupStatus extends Message<AdminAssetCleanupStatus> {
    /**
     * Operator-facing worker state derived from lease and heartbeat state.
     *
     * @generated from field: chatto.admin.v1.AdminAssetCleanupHealth health = 1;
     */
    health: AdminAssetCleanupHealth;
    /**
     * Deletion effects currently waiting for a successful retry.
     *
     * @generated from field: int64 pending_count = 2;
     */
    pendingCount: bigint;
    /**
     * Creation time of the oldest pending deletion, when known.
     *
     * @generated from field: google.protobuf.Timestamp oldest_pending_at = 3;
     */
    oldestPendingAt?: Timestamp;
    /**
     * Whether the elected worker is currently running a cleanup pass.
     *
     * @generated from field: bool pass_in_progress = 4;
     */
    passInProgress: boolean;
    /**
     * Completion time of the most recent pass.
     *
     * @generated from field: google.protobuf.Timestamp last_pass_at = 5;
     */
    lastPassAt?: Timestamp;
    /**
     * Completion time of the most recent fully successful pass.
     *
     * @generated from field: google.protobuf.Timestamp last_successful_pass_at = 6;
     */
    lastSuccessfulPassAt?: Timestamp;
    /**
     * Time of the latest elected-worker heartbeat.
     *
     * @generated from field: google.protobuf.Timestamp updated_at = 7;
     */
    updatedAt?: Timestamp;
    /**
     * Whether the most recent completed pass had one or more failures.
     *
     * @generated from field: bool last_pass_failed = 8;
     */
    lastPassFailed: boolean;
    /**
     * Global EVT sequence through which deletion facts were inspected.
     *
     * @generated from field: string last_inspected_sequence = 9;
     */
    lastInspectedSequence: string;
    /**
     * Current latest global EVT sequence matching asset deletion facts.
     *
     * @generated from field: string latest_deletion_sequence = 10;
     */
    latestDeletionSequence: string;
    constructor(data?: PartialMessage<AdminAssetCleanupStatus>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.AdminAssetCleanupStatus";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): AdminAssetCleanupStatus;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): AdminAssetCleanupStatus;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): AdminAssetCleanupStatus;
    static equals(a: AdminAssetCleanupStatus | PlainMessage<AdminAssetCleanupStatus> | undefined, b: AdminAssetCleanupStatus | PlainMessage<AdminAssetCleanupStatus> | undefined): boolean;
}
/**
 * Broker and application diagnostics shown on the server admin system page.
 *
 * @generated from message chatto.admin.v1.AdminSystemInfo
 */
export declare class AdminSystemInfo extends Message<AdminSystemInfo> {
    /**
     * Current NATS server connection metadata.
     *
     * @generated from field: chatto.admin.v1.AdminConnectionInfo connection = 1;
     */
    connection?: AdminConnectionInfo;
    /**
     * JetStream account limits and usage.
     *
     * @generated from field: chatto.admin.v1.AdminAccountInfo account = 2;
     */
    account?: AdminAccountInfo;
    /**
     * JetStream stream and consumer diagnostics.
     *
     * @generated from field: chatto.admin.v1.AdminNatsStats nats = 3;
     */
    nats?: AdminNatsStats;
    /**
     * Aggregate Chatto object counts.
     *
     * @generated from field: chatto.admin.v1.AdminServerStats stats = 4;
     */
    stats?: AdminServerStats;
    constructor(data?: PartialMessage<AdminSystemInfo>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.AdminSystemInfo";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): AdminSystemInfo;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): AdminSystemInfo;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): AdminSystemInfo;
    static equals(a: AdminSystemInfo | PlainMessage<AdminSystemInfo> | undefined, b: AdminSystemInfo | PlainMessage<AdminSystemInfo> | undefined): boolean;
}
/**
 * Current NATS server connection metadata.
 *
 * @generated from message chatto.admin.v1.AdminConnectionInfo
 */
export declare class AdminConnectionInfo extends Message<AdminConnectionInfo> {
    /**
     * Whether Chatto is currently connected to NATS.
     *
     * @generated from field: bool connected = 1;
     */
    connected: boolean;
    /**
     * Connected NATS server ID.
     *
     * @generated from field: string server_id = 2;
     */
    serverId: string;
    /**
     * Connected NATS server name.
     *
     * @generated from field: string server_name = 3;
     */
    serverName: string;
    /**
     * Connected NATS server version.
     *
     * @generated from field: string version = 4;
     */
    version: string;
    /**
     * Maximum payload accepted by the connected NATS server.
     *
     * @generated from field: int64 max_payload = 5;
     */
    maxPayload: bigint;
    /**
     * Round-trip latency to the connected NATS server.
     *
     * @generated from field: string rtt = 6;
     */
    rtt: string;
    constructor(data?: PartialMessage<AdminConnectionInfo>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.AdminConnectionInfo";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): AdminConnectionInfo;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): AdminConnectionInfo;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): AdminConnectionInfo;
    static equals(a: AdminConnectionInfo | PlainMessage<AdminConnectionInfo> | undefined, b: AdminConnectionInfo | PlainMessage<AdminConnectionInfo> | undefined): boolean;
}
/**
 * JetStream account limits and usage.
 *
 * @generated from message chatto.admin.v1.AdminAccountInfo
 */
export declare class AdminAccountInfo extends Message<AdminAccountInfo> {
    /**
     * Maximum memory storage in bytes. Values less than or equal to zero mean unlimited.
     *
     * @generated from field: int64 memory = 1;
     */
    memory: bigint;
    /**
     * Used memory storage in bytes.
     *
     * @generated from field: int64 memory_used = 2;
     */
    memoryUsed: bigint;
    /**
     * Maximum file storage in bytes. Values less than or equal to zero mean unlimited.
     *
     * @generated from field: int64 storage = 3;
     */
    storage: bigint;
    /**
     * Used file storage in bytes.
     *
     * @generated from field: int64 storage_used = 4;
     */
    storageUsed: bigint;
    /**
     * Maximum number of streams. Values less than or equal to zero mean unlimited.
     *
     * @generated from field: int32 streams = 5;
     */
    streams: number;
    /**
     * Current number of streams.
     *
     * @generated from field: int32 streams_used = 6;
     */
    streamsUsed: number;
    /**
     * Maximum number of consumers. Values less than or equal to zero mean unlimited.
     *
     * @generated from field: int32 consumers = 7;
     */
    consumers: number;
    /**
     * Current number of consumers.
     *
     * @generated from field: int32 consumers_used = 8;
     */
    consumersUsed: number;
    constructor(data?: PartialMessage<AdminAccountInfo>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.AdminAccountInfo";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): AdminAccountInfo;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): AdminAccountInfo;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): AdminAccountInfo;
    static equals(a: AdminAccountInfo | PlainMessage<AdminAccountInfo> | undefined, b: AdminAccountInfo | PlainMessage<AdminAccountInfo> | undefined): boolean;
}
/**
 * Aggregate Chatto object counts.
 *
 * @generated from message chatto.admin.v1.AdminServerStats
 */
export declare class AdminServerStats extends Message<AdminServerStats> {
    /**
     * Registered user count.
     *
     * @generated from field: int32 user_count = 1;
     */
    userCount: number;
    /**
     * Channel room count.
     *
     * @generated from field: int32 channel_room_count = 2;
     */
    channelRoomCount: number;
    /**
     * Direct-message room count.
     *
     * @generated from field: int32 dm_room_count = 3;
     */
    dmRoomCount: number;
    constructor(data?: PartialMessage<AdminServerStats>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.AdminServerStats";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): AdminServerStats;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): AdminServerStats;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): AdminServerStats;
    static equals(a: AdminServerStats | PlainMessage<AdminServerStats> | undefined, b: AdminServerStats | PlainMessage<AdminServerStats> | undefined): boolean;
}
/**
 * JetStream stream and consumer diagnostics.
 *
 * @generated from message chatto.admin.v1.AdminNatsStats
 */
export declare class AdminNatsStats extends Message<AdminNatsStats> {
    /**
     * Total messages stored across all streams.
     *
     * @generated from field: int64 total_messages = 1;
     */
    totalMessages: bigint;
    /**
     * Total bytes stored across all streams.
     *
     * @generated from field: int64 total_bytes = 2;
     */
    totalBytes: bigint;
    /**
     * Total pending messages across all consumers.
     *
     * @generated from field: int64 total_consumer_pending = 3;
     */
    totalConsumerPending: bigint;
    /**
     * Total messages currently waiting for acknowledgement.
     *
     * @generated from field: int32 total_ack_pending = 4;
     */
    totalAckPending: number;
    /**
     * Streams sorted by name.
     *
     * @generated from field: repeated chatto.admin.v1.AdminNatsStreamInfo streams = 5;
     */
    streams: AdminNatsStreamInfo[];
    /**
     * Consumers sorted by stream and name.
     *
     * @generated from field: repeated chatto.admin.v1.AdminNatsConsumerInfo consumers = 6;
     */
    consumers: AdminNatsConsumerInfo[];
    constructor(data?: PartialMessage<AdminNatsStats>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.AdminNatsStats";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): AdminNatsStats;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): AdminNatsStats;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): AdminNatsStats;
    static equals(a: AdminNatsStats | PlainMessage<AdminNatsStats> | undefined, b: AdminNatsStats | PlainMessage<AdminNatsStats> | undefined): boolean;
}
/**
 * JetStream stream state.
 *
 * @generated from message chatto.admin.v1.AdminNatsStreamInfo
 */
export declare class AdminNatsStreamInfo extends Message<AdminNatsStreamInfo> {
    /**
     * Stream name.
     *
     * @generated from field: string name = 1;
     */
    name: string;
    /**
     * Stream description.
     *
     * @generated from field: string description = 2;
     */
    description: string;
    /**
     * Subjects stored in the stream.
     *
     * @generated from field: repeated string subjects = 3;
     */
    subjects: string[];
    /**
     * Storage backend name.
     *
     * @generated from field: string storage = 4;
     */
    storage: string;
    /**
     * Number of messages in the stream.
     *
     * @generated from field: int64 messages = 5;
     */
    messages: bigint;
    /**
     * Number of bytes in the stream.
     *
     * @generated from field: int64 bytes = 6;
     */
    bytes: bigint;
    /**
     * First stream sequence.
     *
     * @generated from field: string first_sequence = 7;
     */
    firstSequence: string;
    /**
     * Last stream sequence.
     *
     * @generated from field: string last_sequence = 8;
     */
    lastSequence: string;
    /**
     * Number of stream consumers.
     *
     * @generated from field: int32 consumer_count = 9;
     */
    consumerCount: number;
    /**
     * Configured stream replica count.
     *
     * @generated from field: int32 replicas = 10;
     */
    replicas: number;
    /**
     * Current cluster leader, when reported by NATS.
     *
     * @generated from field: string cluster_leader = 11;
     */
    clusterLeader: string;
    constructor(data?: PartialMessage<AdminNatsStreamInfo>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.AdminNatsStreamInfo";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): AdminNatsStreamInfo;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): AdminNatsStreamInfo;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): AdminNatsStreamInfo;
    static equals(a: AdminNatsStreamInfo | PlainMessage<AdminNatsStreamInfo> | undefined, b: AdminNatsStreamInfo | PlainMessage<AdminNatsStreamInfo> | undefined): boolean;
}
/**
 * JetStream consumer state.
 *
 * @generated from message chatto.admin.v1.AdminNatsConsumerInfo
 */
export declare class AdminNatsConsumerInfo extends Message<AdminNatsConsumerInfo> {
    /**
     * Stream that owns the consumer.
     *
     * @generated from field: string stream = 1;
     */
    stream: string;
    /**
     * Consumer name.
     *
     * @generated from field: string name = 2;
     */
    name: string;
    /**
     * Durable name, when the consumer is durable.
     *
     * @generated from field: string durable = 3;
     */
    durable: string;
    /**
     * Single filter subject, when configured.
     *
     * @generated from field: string filter_subject = 4;
     */
    filterSubject: string;
    /**
     * Multiple filter subjects, when configured.
     *
     * @generated from field: repeated string filter_subjects = 5;
     */
    filterSubjects: string[];
    /**
     * NATS acknowledgement policy.
     *
     * @generated from field: string ack_policy = 6;
     */
    ackPolicy: string;
    /**
     * Whether this is a pull consumer.
     *
     * @generated from field: bool pull_based = 7;
     */
    pullBased: boolean;
    /**
     * Whether this push consumer has an active subscription.
     *
     * @generated from field: bool push_bound = 8;
     */
    pushBound: boolean;
    /**
     * Pending messages for this consumer.
     *
     * @generated from field: int64 pending = 9;
     */
    pending: bigint;
    /**
     * Messages waiting for acknowledgement.
     *
     * @generated from field: int32 ack_pending = 10;
     */
    ackPending: number;
    /**
     * Redelivered message count.
     *
     * @generated from field: int32 redelivered = 11;
     */
    redelivered: number;
    /**
     * Pull requests waiting for messages.
     *
     * @generated from field: int32 waiting = 12;
     */
    waiting: number;
    /**
     * Delivered consumer sequence.
     *
     * @generated from field: string delivered_consumer_sequence = 13;
     */
    deliveredConsumerSequence: string;
    /**
     * Delivered stream sequence.
     *
     * @generated from field: string delivered_stream_sequence = 14;
     */
    deliveredStreamSequence: string;
    /**
     * Acknowledgement floor consumer sequence.
     *
     * @generated from field: string ack_floor_consumer_sequence = 15;
     */
    ackFloorConsumerSequence: string;
    /**
     * Acknowledgement floor stream sequence.
     *
     * @generated from field: string ack_floor_stream_sequence = 16;
     */
    ackFloorStreamSequence: string;
    constructor(data?: PartialMessage<AdminNatsConsumerInfo>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.AdminNatsConsumerInfo";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): AdminNatsConsumerInfo;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): AdminNatsConsumerInfo;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): AdminNatsConsumerInfo;
    static equals(a: AdminNatsConsumerInfo | PlainMessage<AdminNatsConsumerInfo> | undefined, b: AdminNatsConsumerInfo | PlainMessage<AdminNatsConsumerInfo> | undefined): boolean;
}
/**
 * Event-sourced projection health and memory estimates.
 *
 * @generated from message chatto.admin.v1.AdminProjectionState
 */
export declare class AdminProjectionState extends Message<AdminProjectionState> {
    /**
     * Stable projection key.
     *
     * @generated from field: string key = 1;
     */
    key: string;
    /**
     * Display name.
     *
     * @generated from field: string name = 2;
     */
    name: string;
    /**
     * EVT subjects consumed by this projection.
     *
     * @generated from field: repeated string subjects = 3;
     */
    subjects: string[];
    /**
     * Whether the projection projector is running.
     *
     * @generated from field: bool started = 4;
     */
    started: boolean;
    /**
     * Startup duration in seconds, set after startup completes.
     *
     * @generated from field: optional double startup_duration_seconds = 5;
     */
    startupDurationSeconds?: number;
    /**
     * Last event sequence applied by the projection.
     *
     * @generated from field: string last_applied_sequence = 6;
     */
    lastAppliedSequence: string;
    /**
     * Target sequence among the projection's matching subjects.
     *
     * @generated from field: string matching_stream_sequence = 7;
     */
    matchingStreamSequence: string;
    /**
     * Current last sequence of the EVT stream.
     *
     * @generated from field: string stream_last_sequence = 8;
     */
    streamLastSequence: string;
    /**
     * Matching-subject lag between target and applied sequence.
     *
     * @generated from field: int64 lag = 9;
     */
    lag: bigint;
    /**
     * Whether the projection failed.
     *
     * @generated from field: bool failed = 10;
     */
    failed: boolean;
    /**
     * Sequence that failed, when failed is true.
     *
     * @generated from field: string failed_sequence = 11;
     */
    failedSequence: string;
    /**
     * Failure message, when failed is true.
     *
     * @generated from field: string failure = 12;
     */
    failure: string;
    /**
     * Estimated number of entries held by the projection.
     *
     * @generated from field: int64 entry_count = 13;
     */
    entryCount: bigint;
    /**
     * Estimated memory used by the projection in bytes.
     *
     * @generated from field: int64 estimated_bytes = 14;
     */
    estimatedBytes: bigint;
    /**
     * Estimated average memory per entry in bytes.
     *
     * @generated from field: int64 average_entry_bytes = 15;
     */
    averageEntryBytes: bigint;
    /**
     * Projection-specific diagnostic metrics.
     *
     * @generated from field: repeated chatto.admin.v1.AdminProjectionMetric metrics = 16;
     */
    metrics: AdminProjectionMetric[];
    constructor(data?: PartialMessage<AdminProjectionState>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.AdminProjectionState";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): AdminProjectionState;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): AdminProjectionState;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): AdminProjectionState;
    static equals(a: AdminProjectionState | PlainMessage<AdminProjectionState> | undefined, b: AdminProjectionState | PlainMessage<AdminProjectionState> | undefined): boolean;
}
/**
 * Projection-specific diagnostic metric.
 *
 * @generated from message chatto.admin.v1.AdminProjectionMetric
 */
export declare class AdminProjectionMetric extends Message<AdminProjectionMetric> {
    /**
     * Metric name.
     *
     * @generated from field: string name = 1;
     */
    name: string;
    /**
     * Metric value.
     *
     * @generated from field: int64 value = 2;
     */
    value: bigint;
    /**
     * Estimated memory represented by this metric in bytes.
     *
     * @generated from field: int64 bytes = 3;
     */
    bytes: bigint;
    constructor(data?: PartialMessage<AdminProjectionMetric>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.AdminProjectionMetric";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): AdminProjectionMetric;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): AdminProjectionMetric;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): AdminProjectionMetric;
    static equals(a: AdminProjectionMetric | PlainMessage<AdminProjectionMetric> | undefined, b: AdminProjectionMetric | PlainMessage<AdminProjectionMetric> | undefined): boolean;
}
//# sourceMappingURL=diagnostics_pb.d.ts.map