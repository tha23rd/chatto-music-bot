import type { BinaryReadOptions, FieldList, JsonReadOptions, JsonValue, PartialMessage, PlainMessage } from "@bufbuild/protobuf";
import { Message, proto3 } from "@bufbuild/protobuf";
import { Role } from "../../api/v1/roles_pb.js";
import { User } from "../../api/v1/users_pb.js";
/**
 * Role metadata plus administrative permission state.
 *
 * @generated from message chatto.admin.v1.AdminRole
 */
export declare class AdminRole extends Message<AdminRole> {
    /**
     * Public role metadata shared with ordinary role catalog reads.
     *
     * @generated from field: chatto.api.v1.Role role = 1;
     */
    role?: Role;
    /**
     * Permissions granted by this role.
     *
     * @generated from field: repeated string permissions = 2;
     */
    permissions: string[];
    /**
     * Permissions denied by this role.
     *
     * @generated from field: repeated string permission_denials = 3;
     */
    permissionDenials: string[];
    constructor(data?: PartialMessage<AdminRole>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.AdminRole";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): AdminRole;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): AdminRole;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): AdminRole;
    static equals(a: AdminRole | PlainMessage<AdminRole> | undefined, b: AdminRole | PlainMessage<AdminRole> | undefined): boolean;
}
/**
 * Request the role catalog.
 *
 * @generated from message chatto.admin.v1.ListRolesRequest
 */
export declare class ListRolesRequest extends Message<ListRolesRequest> {
    constructor(data?: PartialMessage<ListRolesRequest>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.ListRolesRequest";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): ListRolesRequest;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): ListRolesRequest;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): ListRolesRequest;
    static equals(a: ListRolesRequest | PlainMessage<ListRolesRequest> | undefined, b: ListRolesRequest | PlainMessage<ListRolesRequest> | undefined): boolean;
}
/**
 * Finite role catalog snapshot plus viewer role-management capabilities.
 *
 * @generated from message chatto.admin.v1.ListRolesResponse
 */
export declare class ListRolesResponse extends Message<ListRolesResponse> {
    /**
     * Roles sorted by position.
     *
     * @generated from field: repeated chatto.admin.v1.AdminRole roles = 1;
     */
    roles: AdminRole[];
    /**
     * Whether the caller may create/update/delete role definitions.
     *
     * @generated from field: bool viewer_can_manage_roles = 2;
     */
    viewerCanManageRoles: boolean;
    /**
     * Whether the caller may assign/revoke roles and view role rosters.
     *
     * @generated from field: bool viewer_can_assign_roles = 3;
     */
    viewerCanAssignRoles: boolean;
    constructor(data?: PartialMessage<ListRolesResponse>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.ListRolesResponse";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): ListRolesResponse;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): ListRolesResponse;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): ListRolesResponse;
    static equals(a: ListRolesResponse | PlainMessage<ListRolesResponse> | undefined, b: ListRolesResponse | PlainMessage<ListRolesResponse> | undefined): boolean;
}
/**
 * Request one role.
 *
 * @generated from message chatto.admin.v1.GetRoleRequest
 */
export declare class GetRoleRequest extends Message<GetRoleRequest> {
    /**
     * Stable role name.
     *
     * @generated from field: string name = 1;
     */
    name: string;
    constructor(data?: PartialMessage<GetRoleRequest>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.GetRoleRequest";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): GetRoleRequest;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): GetRoleRequest;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): GetRoleRequest;
    static equals(a: GetRoleRequest | PlainMessage<GetRoleRequest> | undefined, b: GetRoleRequest | PlainMessage<GetRoleRequest> | undefined): boolean;
}
/**
 * One role plus role-management metadata.
 *
 * @generated from message chatto.admin.v1.GetRoleResponse
 */
export declare class GetRoleResponse extends Message<GetRoleResponse> {
    /**
     * Requested role.
     *
     * @generated from field: chatto.admin.v1.AdminRole role = 1;
     */
    role?: AdminRole;
    /**
     * Explicit users with this role. Empty unless the caller may assign roles.
     *
     * @generated from field: repeated chatto.api.v1.User users = 2;
     */
    users: User[];
    /**
     * Whether the caller may create/update/delete role definitions.
     *
     * @generated from field: bool viewer_can_manage_roles = 3;
     */
    viewerCanManageRoles: boolean;
    /**
     * Whether the caller may assign/revoke roles and view role rosters.
     *
     * @generated from field: bool viewer_can_assign_roles = 4;
     */
    viewerCanAssignRoles: boolean;
    constructor(data?: PartialMessage<GetRoleResponse>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.GetRoleResponse";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): GetRoleResponse;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): GetRoleResponse;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): GetRoleResponse;
    static equals(a: GetRoleResponse | PlainMessage<GetRoleResponse> | undefined, b: GetRoleResponse | PlainMessage<GetRoleResponse> | undefined): boolean;
}
/**
 * Request to create a role.
 *
 * @generated from message chatto.admin.v1.CreateRoleRequest
 */
export declare class CreateRoleRequest extends Message<CreateRoleRequest> {
    /**
     * Stable role name.
     *
     * @generated from field: string name = 1;
     */
    name: string;
    /**
     * Display name shown in admin and mention UIs.
     *
     * @generated from field: string display_name = 2;
     */
    displayName: string;
    /**
     * Optional role description.
     *
     * @generated from field: string description = 3;
     */
    description: string;
    /**
     * Whether messages may notify users assigned to this role.
     *
     * @generated from field: bool pingable = 4;
     */
    pingable: boolean;
    /**
     * Optional 24-bit RGB colour used for member names. Zero uses the client
     * theme's default colour.
     *
     * @generated from field: uint32 color = 5;
     */
    color: number;
    constructor(data?: PartialMessage<CreateRoleRequest>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.CreateRoleRequest";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): CreateRoleRequest;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): CreateRoleRequest;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): CreateRoleRequest;
    static equals(a: CreateRoleRequest | PlainMessage<CreateRoleRequest> | undefined, b: CreateRoleRequest | PlainMessage<CreateRoleRequest> | undefined): boolean;
}
/**
 * Result of creating a role.
 *
 * @generated from message chatto.admin.v1.CreateRoleResponse
 */
export declare class CreateRoleResponse extends Message<CreateRoleResponse> {
    /**
     * Created role.
     *
     * @generated from field: chatto.admin.v1.AdminRole role = 1;
     */
    role?: AdminRole;
    constructor(data?: PartialMessage<CreateRoleResponse>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.CreateRoleResponse";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): CreateRoleResponse;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): CreateRoleResponse;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): CreateRoleResponse;
    static equals(a: CreateRoleResponse | PlainMessage<CreateRoleResponse> | undefined, b: CreateRoleResponse | PlainMessage<CreateRoleResponse> | undefined): boolean;
}
/**
 * Request to update role metadata.
 *
 * @generated from message chatto.admin.v1.UpdateRoleRequest
 */
export declare class UpdateRoleRequest extends Message<UpdateRoleRequest> {
    /**
     * Stable role name.
     *
     * @generated from field: string name = 1;
     */
    name: string;
    /**
     * Display name shown in admin and mention UIs, when changing it.
     *
     * @generated from field: optional string display_name = 2;
     */
    displayName?: string;
    /**
     * Role description, when changing it. Empty clears the description.
     *
     * @generated from field: optional string description = 3;
     */
    description?: string;
    /**
     * Whether messages may notify users assigned to this role, when changing it.
     *
     * @generated from field: optional bool pingable = 4;
     */
    pingable?: boolean;
    /**
     * 24-bit RGB colour, when changing it. Zero restores the client theme's
     * default colour.
     *
     * @generated from field: optional uint32 color = 5;
     */
    color?: number;
    constructor(data?: PartialMessage<UpdateRoleRequest>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.UpdateRoleRequest";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): UpdateRoleRequest;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): UpdateRoleRequest;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): UpdateRoleRequest;
    static equals(a: UpdateRoleRequest | PlainMessage<UpdateRoleRequest> | undefined, b: UpdateRoleRequest | PlainMessage<UpdateRoleRequest> | undefined): boolean;
}
/**
 * Result of updating a role.
 *
 * @generated from message chatto.admin.v1.UpdateRoleResponse
 */
export declare class UpdateRoleResponse extends Message<UpdateRoleResponse> {
    /**
     * Updated role.
     *
     * @generated from field: chatto.admin.v1.AdminRole role = 1;
     */
    role?: AdminRole;
    constructor(data?: PartialMessage<UpdateRoleResponse>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.UpdateRoleResponse";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): UpdateRoleResponse;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): UpdateRoleResponse;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): UpdateRoleResponse;
    static equals(a: UpdateRoleResponse | PlainMessage<UpdateRoleResponse> | undefined, b: UpdateRoleResponse | PlainMessage<UpdateRoleResponse> | undefined): boolean;
}
/**
 * Request to delete a role.
 *
 * @generated from message chatto.admin.v1.DeleteRoleRequest
 */
export declare class DeleteRoleRequest extends Message<DeleteRoleRequest> {
    /**
     * Stable role name.
     *
     * @generated from field: string name = 1;
     */
    name: string;
    constructor(data?: PartialMessage<DeleteRoleRequest>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.DeleteRoleRequest";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): DeleteRoleRequest;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): DeleteRoleRequest;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): DeleteRoleRequest;
    static equals(a: DeleteRoleRequest | PlainMessage<DeleteRoleRequest> | undefined, b: DeleteRoleRequest | PlainMessage<DeleteRoleRequest> | undefined): boolean;
}
/**
 * Result of deleting a role.
 *
 * @generated from message chatto.admin.v1.DeleteRoleResponse
 */
export declare class DeleteRoleResponse extends Message<DeleteRoleResponse> {
    /**
     * True when the request completed.
     *
     * @generated from field: bool deleted = 1;
     */
    deleted: boolean;
    constructor(data?: PartialMessage<DeleteRoleResponse>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.DeleteRoleResponse";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): DeleteRoleResponse;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): DeleteRoleResponse;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): DeleteRoleResponse;
    static equals(a: DeleteRoleResponse | PlainMessage<DeleteRoleResponse> | undefined, b: DeleteRoleResponse | PlainMessage<DeleteRoleResponse> | undefined): boolean;
}
/**
 * Request to replace custom role order.
 *
 * @generated from message chatto.admin.v1.ReorderRolesRequest
 */
export declare class ReorderRolesRequest extends Message<ReorderRolesRequest> {
    /**
     * Ordered custom role names. The list must include every custom role exactly
     * once; system roles keep fixed positions and must not be included.
     *
     * @generated from field: repeated string role_names = 1;
     */
    roleNames: string[];
    constructor(data?: PartialMessage<ReorderRolesRequest>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.ReorderRolesRequest";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): ReorderRolesRequest;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): ReorderRolesRequest;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): ReorderRolesRequest;
    static equals(a: ReorderRolesRequest | PlainMessage<ReorderRolesRequest> | undefined, b: ReorderRolesRequest | PlainMessage<ReorderRolesRequest> | undefined): boolean;
}
/**
 * Result of replacing custom role order.
 *
 * @generated from message chatto.admin.v1.ReorderRolesResponse
 */
export declare class ReorderRolesResponse extends Message<ReorderRolesResponse> {
    /**
     * Full role catalog after reordering.
     *
     * @generated from field: repeated chatto.admin.v1.AdminRole roles = 1;
     */
    roles: AdminRole[];
    constructor(data?: PartialMessage<ReorderRolesResponse>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.ReorderRolesResponse";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): ReorderRolesResponse;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): ReorderRolesResponse;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): ReorderRolesResponse;
    static equals(a: ReorderRolesResponse | PlainMessage<ReorderRolesResponse> | undefined, b: ReorderRolesResponse | PlainMessage<ReorderRolesResponse> | undefined): boolean;
}
//# sourceMappingURL=roles_pb.d.ts.map