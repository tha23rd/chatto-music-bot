import type { BinaryReadOptions, FieldList, JsonReadOptions, JsonValue, PartialMessage, PlainMessage } from "@bufbuild/protobuf";
import { Message, proto3 } from "@bufbuild/protobuf";
import { Role } from "../../api/v1/roles_pb.js";
/**
 * Trinary permission decision used by permission matrices and write requests.
 *
 * @generated from enum chatto.admin.v1.PermissionDecision
 */
export declare enum PermissionDecision {
    /**
     * Unspecified decision; rejected for writes.
     *
     * @generated from enum value: PERMISSION_DECISION_UNSPECIFIED = 0;
     */
    UNSPECIFIED = 0,
    /**
     * Explicit allow.
     *
     * @generated from enum value: PERMISSION_DECISION_ALLOW = 1;
     */
    ALLOW = 1,
    /**
     * Explicit deny.
     *
     * @generated from enum value: PERMISSION_DECISION_DENY = 2;
     */
    DENY = 2,
    /**
     * No explicit decision; clears the permission state on writes.
     *
     * @generated from enum value: PERMISSION_DECISION_NONE = 3;
     */
    NONE = 3
}
/**
 * Scope tier for permission matrices and write requests.
 *
 * @generated from enum chatto.admin.v1.PermissionScopeKind
 */
export declare enum PermissionScopeKind {
    /**
     * Unspecified scope; treated as server scope where older clients omit it.
     *
     * @generated from enum value: PERMISSION_SCOPE_KIND_UNSPECIFIED = 0;
     */
    UNSPECIFIED = 0,
    /**
     * Server tier.
     *
     * @generated from enum value: PERMISSION_SCOPE_KIND_SERVER = 1;
     */
    SERVER = 1,
    /**
     * Room-group tier.
     *
     * @generated from enum value: PERMISSION_SCOPE_KIND_GROUP = 2;
     */
    GROUP = 2,
    /**
     * Room tier.
     *
     * @generated from enum value: PERMISSION_SCOPE_KIND_ROOM = 3;
     */
    ROOM = 3
}
/**
 * Level at which a permission explanation found a decision.
 *
 * @generated from enum chatto.admin.v1.PermissionDecisionLevel
 */
export declare enum PermissionDecisionLevel {
    /**
     * No decision level was reached.
     *
     * @generated from enum value: PERMISSION_DECISION_LEVEL_UNSPECIFIED = 0;
     */
    UNSPECIFIED = 0,
    /**
     * Server-level role or user decision.
     *
     * @generated from enum value: PERMISSION_DECISION_LEVEL_SERVER = 1;
     */
    SERVER = 1,
    /**
     * Room-group-level role or user decision.
     *
     * @generated from enum value: PERMISSION_DECISION_LEVEL_GROUP = 2;
     */
    GROUP = 2,
    /**
     * Room-level role or user decision.
     *
     * @generated from enum value: PERMISSION_DECISION_LEVEL_ROOM = 3;
     */
    ROOM = 3
}
/**
 * Permission scope reference.
 *
 * @generated from message chatto.admin.v1.PermissionScope
 */
export declare class PermissionScope extends Message<PermissionScope> {
    /**
     * Scope tier.
     *
     * @generated from field: chatto.admin.v1.PermissionScopeKind kind = 1;
     */
    kind: PermissionScopeKind;
    /**
     * Scope ID for group or room scope. Empty for server scope.
     *
     * @generated from field: string id = 2;
     */
    id: string;
    constructor(data?: PartialMessage<PermissionScope>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.PermissionScope";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): PermissionScope;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): PermissionScope;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): PermissionScope;
    static equals(a: PermissionScope | PlainMessage<PermissionScope> | undefined, b: PermissionScope | PlainMessage<PermissionScope> | undefined): boolean;
}
/**
 * Permission grants and denials at a single tier.
 *
 * @generated from message chatto.admin.v1.TierPermissions
 */
export declare class TierPermissions extends Message<TierPermissions> {
    /**
     * Explicitly granted permissions.
     *
     * @generated from field: repeated string permissions = 1;
     */
    permissions: string[];
    /**
     * Explicitly denied permissions.
     *
     * @generated from field: repeated string permission_denials = 2;
     */
    permissionDenials: string[];
    constructor(data?: PartialMessage<TierPermissions>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.TierPermissions";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): TierPermissions;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): TierPermissions;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): TierPermissions;
    static equals(a: TierPermissions | PlainMessage<TierPermissions> | undefined, b: TierPermissions | PlainMessage<TierPermissions> | undefined): boolean;
}
/**
 * One role's permission state at a single tier.
 *
 * @generated from message chatto.admin.v1.TierRole
 */
export declare class TierRole extends Message<TierRole> {
    /**
     * Explicit state at this tier.
     *
     * @generated from field: chatto.admin.v1.TierPermissions override = 6;
     */
    override?: TierPermissions;
    /**
     * Allows inherited from broader tiers.
     *
     * @generated from field: repeated string inherited_allows = 7;
     */
    inheritedAllows: string[];
    /**
     * Denials inherited from broader tiers.
     *
     * @generated from field: repeated string inherited_denials = 8;
     */
    inheritedDenials: string[];
    /**
     * Public role metadata.
     *
     * @generated from field: chatto.api.v1.Role role = 9;
     */
    role?: Role;
    constructor(data?: PartialMessage<TierRole>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.TierRole";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): TierRole;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): TierRole;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): TierRole;
    static equals(a: TierRole | PlainMessage<TierRole> | undefined, b: TierRole | PlainMessage<TierRole> | undefined): boolean;
}
/**
 * Role permission matrix for one tier.
 *
 * @generated from message chatto.admin.v1.TierRoles
 */
export declare class TierRoles extends Message<TierRoles> {
    /**
     * Permissions configurable at this tier.
     *
     * @generated from field: repeated string applicable_permissions = 1;
     */
    applicablePermissions: string[];
    /**
     * Roles sorted by position.
     *
     * @generated from field: repeated chatto.admin.v1.TierRole roles = 2;
     */
    roles: TierRole[];
    constructor(data?: PartialMessage<TierRoles>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.TierRoles";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): TierRoles;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): TierRoles;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): TierRoles;
    static equals(a: TierRoles | PlainMessage<TierRoles> | undefined, b: TierRoles | PlainMessage<TierRoles> | undefined): boolean;
}
/**
 * Request a role-permission tier matrix.
 *
 * @generated from message chatto.admin.v1.GetRolePermissionTierMatrixRequest
 */
export declare class GetRolePermissionTierMatrixRequest extends Message<GetRolePermissionTierMatrixRequest> {
    /**
     * Target scope. Omit or use SERVER for server scope.
     *
     * @generated from field: chatto.admin.v1.PermissionScope scope = 1;
     */
    scope?: PermissionScope;
    constructor(data?: PartialMessage<GetRolePermissionTierMatrixRequest>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.GetRolePermissionTierMatrixRequest";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): GetRolePermissionTierMatrixRequest;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): GetRolePermissionTierMatrixRequest;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): GetRolePermissionTierMatrixRequest;
    static equals(a: GetRolePermissionTierMatrixRequest | PlainMessage<GetRolePermissionTierMatrixRequest> | undefined, b: GetRolePermissionTierMatrixRequest | PlainMessage<GetRolePermissionTierMatrixRequest> | undefined): boolean;
}
/**
 * Response containing a role-permission tier matrix.
 *
 * @generated from message chatto.admin.v1.GetRolePermissionTierMatrixResponse
 */
export declare class GetRolePermissionTierMatrixResponse extends Message<GetRolePermissionTierMatrixResponse> {
    /**
     * Requested matrix.
     *
     * @generated from field: chatto.admin.v1.TierRoles matrix = 1;
     */
    matrix?: TierRoles;
    constructor(data?: PartialMessage<GetRolePermissionTierMatrixResponse>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.GetRolePermissionTierMatrixResponse";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): GetRolePermissionTierMatrixResponse;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): GetRolePermissionTierMatrixResponse;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): GetRolePermissionTierMatrixResponse;
    static equals(a: GetRolePermissionTierMatrixResponse | PlainMessage<GetRolePermissionTierMatrixResponse> | undefined, b: GetRolePermissionTierMatrixResponse | PlainMessage<GetRolePermissionTierMatrixResponse> | undefined): boolean;
}
/**
 * Matrix column scope.
 *
 * @generated from message chatto.admin.v1.PermissionMatrixScope
 */
export declare class PermissionMatrixScope extends Message<PermissionMatrixScope> {
    /**
     * Stable scope ID for the server, a group, or a room.
     *
     * @generated from field: string id = 1;
     */
    id: string;
    /**
     * Human-readable label.
     *
     * @generated from field: string label = 2;
     */
    label: string;
    /**
     * Scope tier.
     *
     * @generated from field: chatto.admin.v1.PermissionScopeKind kind = 3;
     */
    kind: PermissionScopeKind;
    /**
     * Parent group ID for room scopes.
     *
     * @generated from field: string parent_group_id = 4;
     */
    parentGroupId: string;
    constructor(data?: PartialMessage<PermissionMatrixScope>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.PermissionMatrixScope";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): PermissionMatrixScope;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): PermissionMatrixScope;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): PermissionMatrixScope;
    static equals(a: PermissionMatrixScope | PlainMessage<PermissionMatrixScope> | undefined, b: PermissionMatrixScope | PlainMessage<PermissionMatrixScope> | undefined): boolean;
}
/**
 * Matrix cell for one permission and scope.
 *
 * @generated from message chatto.admin.v1.PermissionMatrixCell
 */
export declare class PermissionMatrixCell extends Message<PermissionMatrixCell> {
    /**
     * Permission identifier.
     *
     * @generated from field: string permission = 1;
     */
    permission: string;
    /**
     * Scope ID matching PermissionMatrixScope.id.
     *
     * @generated from field: string scope_id = 2;
     */
    scopeId: string;
    /**
     * Explicit decision at this scope.
     *
     * @generated from field: chatto.admin.v1.PermissionDecision override = 3;
     */
    override: PermissionDecision;
    /**
     * Effective decision at this scope.
     *
     * @generated from field: chatto.admin.v1.PermissionDecision effective = 4;
     */
    effective: PermissionDecision;
    constructor(data?: PartialMessage<PermissionMatrixCell>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.PermissionMatrixCell";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): PermissionMatrixCell;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): PermissionMatrixCell;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): PermissionMatrixCell;
    static equals(a: PermissionMatrixCell | PlainMessage<PermissionMatrixCell> | undefined, b: PermissionMatrixCell | PlainMessage<PermissionMatrixCell> | undefined): boolean;
}
/**
 * Permission matrix for one role across all scopes.
 *
 * @generated from message chatto.admin.v1.RolePermissionMatrix
 */
export declare class RolePermissionMatrix extends Message<RolePermissionMatrix> {
    /**
     * Role name.
     *
     * @generated from field: string role_name = 1;
     */
    roleName: string;
    /**
     * Permissions rendered as rows.
     *
     * @generated from field: repeated string applicable_permissions = 2;
     */
    applicablePermissions: string[];
    /**
     * Scopes rendered as columns.
     *
     * @generated from field: repeated chatto.admin.v1.PermissionMatrixScope scopes = 3;
     */
    scopes: PermissionMatrixScope[];
    /**
     * Sparse matrix cells.
     *
     * @generated from field: repeated chatto.admin.v1.PermissionMatrixCell cells = 4;
     */
    cells: PermissionMatrixCell[];
    constructor(data?: PartialMessage<RolePermissionMatrix>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.RolePermissionMatrix";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): RolePermissionMatrix;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): RolePermissionMatrix;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): RolePermissionMatrix;
    static equals(a: RolePermissionMatrix | PlainMessage<RolePermissionMatrix> | undefined, b: RolePermissionMatrix | PlainMessage<RolePermissionMatrix> | undefined): boolean;
}
/**
 * Request one role's permission matrix.
 *
 * @generated from message chatto.admin.v1.GetRolePermissionMatrixRequest
 */
export declare class GetRolePermissionMatrixRequest extends Message<GetRolePermissionMatrixRequest> {
    /**
     * Stable role name.
     *
     * @generated from field: string role_name = 1;
     */
    roleName: string;
    constructor(data?: PartialMessage<GetRolePermissionMatrixRequest>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.GetRolePermissionMatrixRequest";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): GetRolePermissionMatrixRequest;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): GetRolePermissionMatrixRequest;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): GetRolePermissionMatrixRequest;
    static equals(a: GetRolePermissionMatrixRequest | PlainMessage<GetRolePermissionMatrixRequest> | undefined, b: GetRolePermissionMatrixRequest | PlainMessage<GetRolePermissionMatrixRequest> | undefined): boolean;
}
/**
 * Response containing one role's permission matrix.
 *
 * @generated from message chatto.admin.v1.GetRolePermissionMatrixResponse
 */
export declare class GetRolePermissionMatrixResponse extends Message<GetRolePermissionMatrixResponse> {
    /**
     * Requested matrix.
     *
     * @generated from field: chatto.admin.v1.RolePermissionMatrix matrix = 1;
     */
    matrix?: RolePermissionMatrix;
    constructor(data?: PartialMessage<GetRolePermissionMatrixResponse>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.GetRolePermissionMatrixResponse";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): GetRolePermissionMatrixResponse;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): GetRolePermissionMatrixResponse;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): GetRolePermissionMatrixResponse;
    static equals(a: GetRolePermissionMatrixResponse | PlainMessage<GetRolePermissionMatrixResponse> | undefined, b: GetRolePermissionMatrixResponse | PlainMessage<GetRolePermissionMatrixResponse> | undefined): boolean;
}
/**
 * Permission matrix for one user across all scopes.
 *
 * @generated from message chatto.admin.v1.UserPermissionMatrix
 */
export declare class UserPermissionMatrix extends Message<UserPermissionMatrix> {
    /**
     * User ID.
     *
     * @generated from field: string user_id = 1;
     */
    userId: string;
    /**
     * Permissions rendered as rows.
     *
     * @generated from field: repeated string applicable_permissions = 2;
     */
    applicablePermissions: string[];
    /**
     * Scopes rendered as columns.
     *
     * @generated from field: repeated chatto.admin.v1.PermissionMatrixScope scopes = 3;
     */
    scopes: PermissionMatrixScope[];
    /**
     * Sparse matrix cells.
     *
     * @generated from field: repeated chatto.admin.v1.PermissionMatrixCell cells = 4;
     */
    cells: PermissionMatrixCell[];
    constructor(data?: PartialMessage<UserPermissionMatrix>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.UserPermissionMatrix";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): UserPermissionMatrix;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): UserPermissionMatrix;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): UserPermissionMatrix;
    static equals(a: UserPermissionMatrix | PlainMessage<UserPermissionMatrix> | undefined, b: UserPermissionMatrix | PlainMessage<UserPermissionMatrix> | undefined): boolean;
}
/**
 * One resource-oriented permission decision at a concrete scope.
 *
 * This is the row-oriented counterpart to PermissionMatrixCell. Prefer this
 * shape when building integrations that do not need matrix column joins.
 *
 * @generated from message chatto.admin.v1.ScopedPermissionDecision
 */
export declare class ScopedPermissionDecision extends Message<ScopedPermissionDecision> {
    /**
     * Permission identifier.
     *
     * @generated from field: string permission = 1;
     */
    permission: string;
    /**
     * Server, group, or room scope this decision applies to.
     *
     * @generated from field: chatto.admin.v1.PermissionScope scope = 2;
     */
    scope?: PermissionScope;
    /**
     * Explicit decision stored at this scope.
     *
     * @generated from field: chatto.admin.v1.PermissionDecision override = 3;
     */
    override: PermissionDecision;
    /**
     * Effective decision after inherited broader scopes are applied.
     *
     * @generated from field: chatto.admin.v1.PermissionDecision effective = 4;
     */
    effective: PermissionDecision;
    constructor(data?: PartialMessage<ScopedPermissionDecision>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.ScopedPermissionDecision";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): ScopedPermissionDecision;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): ScopedPermissionDecision;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): ScopedPermissionDecision;
    static equals(a: ScopedPermissionDecision | PlainMessage<ScopedPermissionDecision> | undefined, b: ScopedPermissionDecision | PlainMessage<ScopedPermissionDecision> | undefined): boolean;
}
/**
 * Stored permission decision returned after a write.
 *
 * @generated from message chatto.admin.v1.PermissionDecisionUpdate
 */
export declare class PermissionDecisionUpdate extends Message<PermissionDecisionUpdate> {
    /**
     * Permission identifier.
     *
     * @generated from field: string permission = 1;
     */
    permission: string;
    /**
     * Server, group, or room scope this decision applies to.
     *
     * @generated from field: chatto.admin.v1.PermissionScope scope = 2;
     */
    scope?: PermissionScope;
    /**
     * Stored decision after the write. NONE means no explicit decision remains.
     *
     * @generated from field: chatto.admin.v1.PermissionDecision decision = 3;
     */
    decision: PermissionDecision;
    constructor(data?: PartialMessage<PermissionDecisionUpdate>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.PermissionDecisionUpdate";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): PermissionDecisionUpdate;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): PermissionDecisionUpdate;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): PermissionDecisionUpdate;
    static equals(a: PermissionDecisionUpdate | PlainMessage<PermissionDecisionUpdate> | undefined, b: PermissionDecisionUpdate | PlainMessage<PermissionDecisionUpdate> | undefined): boolean;
}
/**
 * Request explicit/effective permission decisions for one role.
 *
 * @generated from message chatto.admin.v1.ListRolePermissionDecisionsRequest
 */
export declare class ListRolePermissionDecisionsRequest extends Message<ListRolePermissionDecisionsRequest> {
    /**
     * Stable role name.
     *
     * @generated from field: string role_name = 1;
     */
    roleName: string;
    constructor(data?: PartialMessage<ListRolePermissionDecisionsRequest>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.ListRolePermissionDecisionsRequest";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): ListRolePermissionDecisionsRequest;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): ListRolePermissionDecisionsRequest;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): ListRolePermissionDecisionsRequest;
    static equals(a: ListRolePermissionDecisionsRequest | PlainMessage<ListRolePermissionDecisionsRequest> | undefined, b: ListRolePermissionDecisionsRequest | PlainMessage<ListRolePermissionDecisionsRequest> | undefined): boolean;
}
/**
 * Resource-oriented permission decisions for one role.
 *
 * @generated from message chatto.admin.v1.ListRolePermissionDecisionsResponse
 */
export declare class ListRolePermissionDecisionsResponse extends Message<ListRolePermissionDecisionsResponse> {
    /**
     * Stable role name.
     *
     * @generated from field: string role_name = 1;
     */
    roleName: string;
    /**
     * Permission decisions keyed by permission and typed scope.
     *
     * @generated from field: repeated chatto.admin.v1.ScopedPermissionDecision decisions = 2;
     */
    decisions: ScopedPermissionDecision[];
    constructor(data?: PartialMessage<ListRolePermissionDecisionsResponse>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.ListRolePermissionDecisionsResponse";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): ListRolePermissionDecisionsResponse;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): ListRolePermissionDecisionsResponse;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): ListRolePermissionDecisionsResponse;
    static equals(a: ListRolePermissionDecisionsResponse | PlainMessage<ListRolePermissionDecisionsResponse> | undefined, b: ListRolePermissionDecisionsResponse | PlainMessage<ListRolePermissionDecisionsResponse> | undefined): boolean;
}
/**
 * Request explicit/effective permission decisions for one user.
 *
 * @generated from message chatto.admin.v1.ListUserPermissionDecisionsRequest
 */
export declare class ListUserPermissionDecisionsRequest extends Message<ListUserPermissionDecisionsRequest> {
    /**
     * User ID.
     *
     * @generated from field: string user_id = 1;
     */
    userId: string;
    constructor(data?: PartialMessage<ListUserPermissionDecisionsRequest>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.ListUserPermissionDecisionsRequest";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): ListUserPermissionDecisionsRequest;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): ListUserPermissionDecisionsRequest;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): ListUserPermissionDecisionsRequest;
    static equals(a: ListUserPermissionDecisionsRequest | PlainMessage<ListUserPermissionDecisionsRequest> | undefined, b: ListUserPermissionDecisionsRequest | PlainMessage<ListUserPermissionDecisionsRequest> | undefined): boolean;
}
/**
 * Resource-oriented permission decisions for one user.
 *
 * @generated from message chatto.admin.v1.ListUserPermissionDecisionsResponse
 */
export declare class ListUserPermissionDecisionsResponse extends Message<ListUserPermissionDecisionsResponse> {
    /**
     * User ID.
     *
     * @generated from field: string user_id = 1;
     */
    userId: string;
    /**
     * Permission decisions keyed by permission and typed scope.
     *
     * @generated from field: repeated chatto.admin.v1.ScopedPermissionDecision decisions = 2;
     */
    decisions: ScopedPermissionDecision[];
    constructor(data?: PartialMessage<ListUserPermissionDecisionsResponse>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.ListUserPermissionDecisionsResponse";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): ListUserPermissionDecisionsResponse;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): ListUserPermissionDecisionsResponse;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): ListUserPermissionDecisionsResponse;
    static equals(a: ListUserPermissionDecisionsResponse | PlainMessage<ListUserPermissionDecisionsResponse> | undefined, b: ListUserPermissionDecisionsResponse | PlainMessage<ListUserPermissionDecisionsResponse> | undefined): boolean;
}
/**
 * One explicit decision encountered while explaining a permission.
 *
 * @generated from message chatto.admin.v1.PermissionTraceEntry
 */
export declare class PermissionTraceEntry extends Message<PermissionTraceEntry> {
    /**
     * Level at which this decision was observed.
     *
     * @generated from field: chatto.admin.v1.PermissionDecisionLevel level = 1;
     */
    level: PermissionDecisionLevel;
    /**
     * Role name, user ID, or policy marker that produced the decision.
     *
     * @generated from field: string role_name = 2;
     */
    roleName: string;
    /**
     * Decision observed at this trace step.
     *
     * @generated from field: chatto.admin.v1.PermissionDecision decision = 3;
     */
    decision: PermissionDecision;
    /**
     * Whether this entry is the winning decision.
     *
     * @generated from field: bool applied = 4;
     */
    applied: boolean;
    constructor(data?: PartialMessage<PermissionTraceEntry>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.PermissionTraceEntry";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): PermissionTraceEntry;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): PermissionTraceEntry;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): PermissionTraceEntry;
    static equals(a: PermissionTraceEntry | PlainMessage<PermissionTraceEntry> | undefined, b: PermissionTraceEntry | PlainMessage<PermissionTraceEntry> | undefined): boolean;
}
/**
 * Full decision trace for one permission and target user.
 *
 * @generated from message chatto.admin.v1.PermissionExplanation
 */
export declare class PermissionExplanation extends Message<PermissionExplanation> {
    /**
     * Permission identifier.
     *
     * @generated from field: string permission = 1;
     */
    permission: string;
    /**
     * Overall decision after resolving named subjects and the everyone baseline.
     *
     * @generated from field: chatto.admin.v1.PermissionDecision state = 2;
     */
    state: PermissionDecision;
    /**
     * Level of the winning decision, when state is not NONE.
     *
     * @generated from field: chatto.admin.v1.PermissionDecisionLevel decided_at = 3;
     */
    decidedAt: PermissionDecisionLevel;
    /**
     * Role name, user ID, or policy marker that produced the winning decision.
     *
     * @generated from field: string decided_by_role = 4;
     */
    decidedByRole: string;
    /**
     * Ordered decision trace. The first entry is the winning decision.
     *
     * @generated from field: repeated chatto.admin.v1.PermissionTraceEntry trace = 5;
     */
    trace: PermissionTraceEntry[];
    constructor(data?: PartialMessage<PermissionExplanation>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.PermissionExplanation";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): PermissionExplanation;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): PermissionExplanation;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): PermissionExplanation;
    static equals(a: PermissionExplanation | PlainMessage<PermissionExplanation> | undefined, b: PermissionExplanation | PlainMessage<PermissionExplanation> | undefined): boolean;
}
/**
 * Request permission explanations for a user at server or room scope.
 *
 * @generated from message chatto.admin.v1.ExplainPermissionsRequest
 */
export declare class ExplainPermissionsRequest extends Message<ExplainPermissionsRequest> {
    /**
     * User whose permissions should be explained.
     *
     * @generated from field: string user_id = 1;
     */
    userId: string;
    /**
     * Optional room scope. Omit for server-scoped permissions.
     *
     * @generated from field: string room_id = 2;
     */
    roomId: string;
    constructor(data?: PartialMessage<ExplainPermissionsRequest>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.ExplainPermissionsRequest";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): ExplainPermissionsRequest;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): ExplainPermissionsRequest;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): ExplainPermissionsRequest;
    static equals(a: ExplainPermissionsRequest | PlainMessage<ExplainPermissionsRequest> | undefined, b: ExplainPermissionsRequest | PlainMessage<ExplainPermissionsRequest> | undefined): boolean;
}
/**
 * Permission explanations for all permissions applicable at the requested scope.
 *
 * @generated from message chatto.admin.v1.ExplainPermissionsResponse
 */
export declare class ExplainPermissionsResponse extends Message<ExplainPermissionsResponse> {
    /**
     * Explanation rows sorted by permission metadata order.
     *
     * @generated from field: repeated chatto.admin.v1.PermissionExplanation explanations = 1;
     */
    explanations: PermissionExplanation[];
    constructor(data?: PartialMessage<ExplainPermissionsResponse>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.ExplainPermissionsResponse";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): ExplainPermissionsResponse;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): ExplainPermissionsResponse;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): ExplainPermissionsResponse;
    static equals(a: ExplainPermissionsResponse | PlainMessage<ExplainPermissionsResponse> | undefined, b: ExplainPermissionsResponse | PlainMessage<ExplainPermissionsResponse> | undefined): boolean;
}
/**
 * Request one user's permission matrix.
 *
 * @generated from message chatto.admin.v1.GetUserPermissionMatrixRequest
 */
export declare class GetUserPermissionMatrixRequest extends Message<GetUserPermissionMatrixRequest> {
    /**
     * User ID.
     *
     * @generated from field: string user_id = 1;
     */
    userId: string;
    constructor(data?: PartialMessage<GetUserPermissionMatrixRequest>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.GetUserPermissionMatrixRequest";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): GetUserPermissionMatrixRequest;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): GetUserPermissionMatrixRequest;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): GetUserPermissionMatrixRequest;
    static equals(a: GetUserPermissionMatrixRequest | PlainMessage<GetUserPermissionMatrixRequest> | undefined, b: GetUserPermissionMatrixRequest | PlainMessage<GetUserPermissionMatrixRequest> | undefined): boolean;
}
/**
 * Response containing one user's permission matrix.
 *
 * @generated from message chatto.admin.v1.GetUserPermissionMatrixResponse
 */
export declare class GetUserPermissionMatrixResponse extends Message<GetUserPermissionMatrixResponse> {
    /**
     * Requested matrix.
     *
     * @generated from field: chatto.admin.v1.UserPermissionMatrix matrix = 1;
     */
    matrix?: UserPermissionMatrix;
    constructor(data?: PartialMessage<GetUserPermissionMatrixResponse>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.GetUserPermissionMatrixResponse";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): GetUserPermissionMatrixResponse;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): GetUserPermissionMatrixResponse;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): GetUserPermissionMatrixResponse;
    static equals(a: GetUserPermissionMatrixResponse | PlainMessage<GetUserPermissionMatrixResponse> | undefined, b: GetUserPermissionMatrixResponse | PlainMessage<GetUserPermissionMatrixResponse> | undefined): boolean;
}
/**
 * Request to set one role permission state.
 *
 * @generated from message chatto.admin.v1.SetRolePermissionRequest
 */
export declare class SetRolePermissionRequest extends Message<SetRolePermissionRequest> {
    /**
     * Role name.
     *
     * @generated from field: string role_name = 1;
     */
    roleName: string;
    /**
     * Permission identifier.
     *
     * @generated from field: string permission = 2;
     */
    permission: string;
    /**
     * New decision. NONE clears the explicit state.
     *
     * @generated from field: chatto.admin.v1.PermissionDecision decision = 3;
     */
    decision: PermissionDecision;
    /**
     * Target scope. Omit or use SERVER for server scope.
     *
     * @generated from field: chatto.admin.v1.PermissionScope scope = 4;
     */
    scope?: PermissionScope;
    constructor(data?: PartialMessage<SetRolePermissionRequest>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.SetRolePermissionRequest";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): SetRolePermissionRequest;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): SetRolePermissionRequest;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): SetRolePermissionRequest;
    static equals(a: SetRolePermissionRequest | PlainMessage<SetRolePermissionRequest> | undefined, b: SetRolePermissionRequest | PlainMessage<SetRolePermissionRequest> | undefined): boolean;
}
/**
 * Result of setting one role permission state.
 *
 * @generated from message chatto.admin.v1.SetRolePermissionResponse
 */
export declare class SetRolePermissionResponse extends Message<SetRolePermissionResponse> {
    /**
     * Updated permission decision for the requested role/scope cell.
     *
     * @generated from field: chatto.admin.v1.PermissionDecisionUpdate decision = 1;
     */
    decision?: PermissionDecisionUpdate;
    constructor(data?: PartialMessage<SetRolePermissionResponse>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.SetRolePermissionResponse";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): SetRolePermissionResponse;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): SetRolePermissionResponse;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): SetRolePermissionResponse;
    static equals(a: SetRolePermissionResponse | PlainMessage<SetRolePermissionResponse> | undefined, b: SetRolePermissionResponse | PlainMessage<SetRolePermissionResponse> | undefined): boolean;
}
/**
 * Request to set one user permission state.
 *
 * @generated from message chatto.admin.v1.SetUserPermissionRequest
 */
export declare class SetUserPermissionRequest extends Message<SetUserPermissionRequest> {
    /**
     * Target user ID.
     *
     * @generated from field: string user_id = 1;
     */
    userId: string;
    /**
     * Permission identifier.
     *
     * @generated from field: string permission = 2;
     */
    permission: string;
    /**
     * New decision. NONE clears the explicit state.
     *
     * @generated from field: chatto.admin.v1.PermissionDecision decision = 3;
     */
    decision: PermissionDecision;
    /**
     * Target scope. Omit or use SERVER for server scope.
     *
     * @generated from field: chatto.admin.v1.PermissionScope scope = 4;
     */
    scope?: PermissionScope;
    constructor(data?: PartialMessage<SetUserPermissionRequest>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.SetUserPermissionRequest";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): SetUserPermissionRequest;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): SetUserPermissionRequest;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): SetUserPermissionRequest;
    static equals(a: SetUserPermissionRequest | PlainMessage<SetUserPermissionRequest> | undefined, b: SetUserPermissionRequest | PlainMessage<SetUserPermissionRequest> | undefined): boolean;
}
/**
 * Result of setting one user permission state.
 *
 * @generated from message chatto.admin.v1.SetUserPermissionResponse
 */
export declare class SetUserPermissionResponse extends Message<SetUserPermissionResponse> {
    /**
     * Updated permission decision for the requested user/scope cell.
     *
     * @generated from field: chatto.admin.v1.PermissionDecisionUpdate decision = 1;
     */
    decision?: PermissionDecisionUpdate;
    constructor(data?: PartialMessage<SetUserPermissionResponse>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.SetUserPermissionResponse";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): SetUserPermissionResponse;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): SetUserPermissionResponse;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): SetUserPermissionResponse;
    static equals(a: SetUserPermissionResponse | PlainMessage<SetUserPermissionResponse> | undefined, b: SetUserPermissionResponse | PlainMessage<SetUserPermissionResponse> | undefined): boolean;
}
//# sourceMappingURL=permissions_pb.d.ts.map