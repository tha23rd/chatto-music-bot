import type { BinaryReadOptions, FieldList, JsonReadOptions, JsonValue, PartialMessage, PlainMessage } from "@bufbuild/protobuf";
import { Message, proto3, Timestamp } from "@bufbuild/protobuf";
import { User } from "../../api/v1/users_pb.js";
import { PageInfo, PageRequest } from "../../api/v1/pagination_pb.js";
import { Role } from "../../api/v1/roles_pb.js";
import { AdminRole } from "./roles_pb.js";
/**
 * User row returned by server-admin member management reads.
 *
 * The embedded user record carries public identity fields; remaining fields are
 * admin/member metadata with visibility controlled by the service.
 *
 * @generated from message chatto.admin.v1.AdminMember
 */
export declare class AdminMember extends Message<AdminMember> {
    /**
     * Explicit role assignments. The implicit everyone role is omitted.
     *
     * @generated from field: repeated string roles = 5;
     */
    roles: string[];
    /**
     * Account creation time, when known.
     *
     * @generated from field: google.protobuf.Timestamp created_at = 6;
     */
    createdAt?: Timestamp;
    /**
     * Whether the caller may see that the user has a verified email and one exists.
     *
     * @generated from field: bool has_verified_email = 8;
     */
    hasVerifiedEmail: boolean;
    /**
     * Verified email addresses visible to the caller.
     *
     * @generated from field: repeated string verified_emails = 9;
     */
    verifiedEmails: string[];
    /**
     * Whether the caller may delete this account.
     *
     * @generated from field: bool viewer_can_delete_account = 10;
     */
    viewerCanDeleteAccount: boolean;
    /**
     * Last self-service username change, when visible and known.
     *
     * @generated from field: google.protobuf.Timestamp last_login_change = 11;
     */
    lastLoginChange?: Timestamp;
    /**
     * Public identity fields for this user.
     *
     * @generated from field: chatto.api.v1.User user = 12;
     */
    user?: User;
    constructor(data?: PartialMessage<AdminMember>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.AdminMember";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): AdminMember;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): AdminMember;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): AdminMember;
    static equals(a: AdminMember | PlainMessage<AdminMember> | undefined, b: AdminMember | PlainMessage<AdminMember> | undefined): boolean;
}
/**
 * Request server-admin member rows.
 *
 * @generated from message chatto.admin.v1.ListMembersRequest
 */
export declare class ListMembersRequest extends Message<ListMembersRequest> {
    /**
     * Case-insensitive login/display-name search term. Empty disables search.
     *
     * @generated from field: string search = 1;
     */
    search: string;
    /**
     * Page request. Defaults to 20 results when absent or limit is zero.
     *
     * @generated from field: chatto.api.v1.PageRequest page = 4;
     */
    page?: PageRequest;
    constructor(data?: PartialMessage<ListMembersRequest>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.ListMembersRequest";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): ListMembersRequest;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): ListMembersRequest;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): ListMembersRequest;
    static equals(a: ListMembersRequest | PlainMessage<ListMembersRequest> | undefined, b: ListMembersRequest | PlainMessage<ListMembersRequest> | undefined): boolean;
}
/**
 * Server-admin member rows plus role summaries.
 *
 * @generated from message chatto.admin.v1.ListMembersResponse
 */
export declare class ListMembersResponse extends Message<ListMembersResponse> {
    /**
     * Matching members.
     *
     * @generated from field: repeated chatto.admin.v1.AdminMember members = 1;
     */
    members: AdminMember[];
    /**
     * Public roles for display-name lookup.
     *
     * @generated from field: repeated chatto.api.v1.Role roles = 2;
     */
    roles: Role[];
    /**
     * Page metadata.
     *
     * @generated from field: chatto.api.v1.PageInfo page = 5;
     */
    page?: PageInfo;
    constructor(data?: PartialMessage<ListMembersResponse>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.ListMembersResponse";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): ListMembersResponse;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): ListMembersResponse;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): ListMembersResponse;
    static equals(a: ListMembersResponse | PlainMessage<ListMembersResponse> | undefined, b: ListMembersResponse | PlainMessage<ListMembersResponse> | undefined): boolean;
}
/**
 * Request one server-admin member detail record.
 *
 * @generated from message chatto.admin.v1.GetMemberRequest
 */
export declare class GetMemberRequest extends Message<GetMemberRequest> {
    /**
     * @generated from oneof chatto.admin.v1.GetMemberRequest.target
     */
    target: {
        /**
         * Target stable user ID.
         *
         * @generated from field: string user_id = 1;
         */
        value: string;
        case: "userId";
    } | {
        /**
         * Target login identifier.
         *
         * @generated from field: string login = 2;
         */
        value: string;
        case: "login";
    } | {
        case: undefined;
        value?: undefined;
    };
    constructor(data?: PartialMessage<GetMemberRequest>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.GetMemberRequest";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): GetMemberRequest;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): GetMemberRequest;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): GetMemberRequest;
    static equals(a: GetMemberRequest | PlainMessage<GetMemberRequest> | undefined, b: GetMemberRequest | PlainMessage<GetMemberRequest> | undefined): boolean;
}
/**
 * Server-admin member detail payload.
 *
 * @generated from message chatto.admin.v1.GetMemberResponse
 */
export declare class GetMemberResponse extends Message<GetMemberResponse> {
    /**
     * Member record.
     *
     * @generated from field: chatto.admin.v1.AdminMember member = 1;
     */
    member?: AdminMember;
    /**
     * Roles for assignment UI.
     *
     * @generated from field: repeated chatto.admin.v1.AdminRole roles = 2;
     */
    roles: AdminRole[];
    /**
     * Permissions available for per-user overrides.
     *
     * @generated from field: repeated string available_permissions = 3;
     */
    availablePermissions: string[];
    /**
     * Whether the caller may assign/revoke roles.
     *
     * @generated from field: bool viewer_can_assign_roles = 4;
     */
    viewerCanAssignRoles: boolean;
    /**
     * Whether the caller may edit role definitions.
     *
     * @generated from field: bool viewer_can_manage_roles = 5;
     */
    viewerCanManageRoles: boolean;
    /**
     * Whether the caller may edit direct user permissions.
     *
     * @generated from field: bool viewer_can_manage_user_permissions = 6;
     */
    viewerCanManageUserPermissions: boolean;
    /**
     * Roles the caller may assign without granting authority the caller does not
     * possess. Populated when assignment limits are enforced.
     *
     * @generated from field: repeated string assignable_role_names = 7;
     */
    assignableRoleNames: string[];
    /**
     * Roles the caller may revoke without removing restrictions or authority
     * beyond the caller's own. Populated when assignment limits are enforced.
     *
     * @generated from field: repeated string revocable_role_names = 8;
     */
    revocableRoleNames: string[];
    /**
     * True when assignable_role_names and revocable_role_names are authoritative.
     * Older servers leave this false and clients may retain legacy behaviour.
     *
     * @generated from field: bool role_assignment_limits_enforced = 9;
     */
    roleAssignmentLimitsEnforced: boolean;
    constructor(data?: PartialMessage<GetMemberResponse>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.GetMemberResponse";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): GetMemberResponse;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): GetMemberResponse;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): GetMemberResponse;
    static equals(a: GetMemberResponse | PlainMessage<GetMemberResponse> | undefined, b: GetMemberResponse | PlainMessage<GetMemberResponse> | undefined): boolean;
}
/**
 * Request server-admin member rows for a set of stable user IDs.
 *
 * @generated from message chatto.admin.v1.BatchGetMembersRequest
 */
export declare class BatchGetMembersRequest extends Message<BatchGetMembersRequest> {
    /**
     * Required target user IDs. Unknown IDs are omitted from the response.
     *
     * @generated from field: repeated string user_ids = 1;
     */
    userIds: string[];
    constructor(data?: PartialMessage<BatchGetMembersRequest>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.BatchGetMembersRequest";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): BatchGetMembersRequest;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): BatchGetMembersRequest;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): BatchGetMembersRequest;
    static equals(a: BatchGetMembersRequest | PlainMessage<BatchGetMembersRequest> | undefined, b: BatchGetMembersRequest | PlainMessage<BatchGetMembersRequest> | undefined): boolean;
}
/**
 * Batch server-admin member response.
 *
 * @generated from message chatto.admin.v1.BatchGetMembersResponse
 */
export declare class BatchGetMembersResponse extends Message<BatchGetMembersResponse> {
    /**
     * Found members. The server preserves first-seen request order and
     * de-duplicates repeated IDs.
     *
     * @generated from field: repeated chatto.admin.v1.AdminMember members = 1;
     */
    members: AdminMember[];
    /**
     * Public roles for display-name lookup.
     *
     * @generated from field: repeated chatto.api.v1.Role roles = 2;
     */
    roles: Role[];
    constructor(data?: PartialMessage<BatchGetMembersResponse>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.BatchGetMembersResponse";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): BatchGetMembersResponse;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): BatchGetMembersResponse;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): BatchGetMembersResponse;
    static equals(a: BatchGetMembersResponse | PlainMessage<BatchGetMembersResponse> | undefined, b: BatchGetMembersResponse | PlainMessage<BatchGetMembersResponse> | undefined): boolean;
}
/**
 * Request to assign a role to a user.
 *
 * @generated from message chatto.admin.v1.AssignRoleRequest
 */
export declare class AssignRoleRequest extends Message<AssignRoleRequest> {
    /**
     * Target user ID.
     *
     * @generated from field: string user_id = 1;
     */
    userId: string;
    /**
     * Role name to assign.
     *
     * @generated from field: string role_name = 2;
     */
    roleName: string;
    constructor(data?: PartialMessage<AssignRoleRequest>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.AssignRoleRequest";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): AssignRoleRequest;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): AssignRoleRequest;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): AssignRoleRequest;
    static equals(a: AssignRoleRequest | PlainMessage<AssignRoleRequest> | undefined, b: AssignRoleRequest | PlainMessage<AssignRoleRequest> | undefined): boolean;
}
/**
 * Result of assigning a role.
 *
 * @generated from message chatto.admin.v1.AssignRoleResponse
 */
export declare class AssignRoleResponse extends Message<AssignRoleResponse> {
    /**
     * Updated admin member row.
     *
     * @generated from field: chatto.admin.v1.AdminMember member = 2;
     */
    member?: AdminMember;
    constructor(data?: PartialMessage<AssignRoleResponse>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.AssignRoleResponse";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): AssignRoleResponse;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): AssignRoleResponse;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): AssignRoleResponse;
    static equals(a: AssignRoleResponse | PlainMessage<AssignRoleResponse> | undefined, b: AssignRoleResponse | PlainMessage<AssignRoleResponse> | undefined): boolean;
}
/**
 * Request to revoke a role from a user.
 *
 * @generated from message chatto.admin.v1.RevokeRoleRequest
 */
export declare class RevokeRoleRequest extends Message<RevokeRoleRequest> {
    /**
     * Target user ID.
     *
     * @generated from field: string user_id = 1;
     */
    userId: string;
    /**
     * Role name to revoke.
     *
     * @generated from field: string role_name = 2;
     */
    roleName: string;
    constructor(data?: PartialMessage<RevokeRoleRequest>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.RevokeRoleRequest";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): RevokeRoleRequest;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): RevokeRoleRequest;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): RevokeRoleRequest;
    static equals(a: RevokeRoleRequest | PlainMessage<RevokeRoleRequest> | undefined, b: RevokeRoleRequest | PlainMessage<RevokeRoleRequest> | undefined): boolean;
}
/**
 * Result of revoking a role.
 *
 * @generated from message chatto.admin.v1.RevokeRoleResponse
 */
export declare class RevokeRoleResponse extends Message<RevokeRoleResponse> {
    /**
     * Updated admin member row.
     *
     * @generated from field: chatto.admin.v1.AdminMember member = 2;
     */
    member?: AdminMember;
    constructor(data?: PartialMessage<RevokeRoleResponse>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.RevokeRoleResponse";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): RevokeRoleResponse;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): RevokeRoleResponse;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): RevokeRoleResponse;
    static equals(a: RevokeRoleResponse | PlainMessage<RevokeRoleResponse> | undefined, b: RevokeRoleResponse | PlainMessage<RevokeRoleResponse> | undefined): boolean;
}
/**
 * Request to update a user's identity as a server-admin action.
 *
 * @generated from message chatto.admin.v1.UpdateUserRequest
 */
export declare class UpdateUserRequest extends Message<UpdateUserRequest> {
    /**
     * Target user ID.
     *
     * @generated from field: string user_id = 1;
     */
    userId: string;
    /**
     * New display name, when changing it. Empty clears the explicit display
     * name. The server also rejects control and confusing invisible characters.
     *
     * @generated from field: optional string display_name = 2;
     */
    displayName?: string;
    /**
     * New login identifier, when changing it. The server accepts ASCII letters,
     * digits, period, underscore, and hyphen, starting with a letter or digit.
     *
     * @generated from field: optional string login = 3;
     */
    login?: string;
    constructor(data?: PartialMessage<UpdateUserRequest>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.UpdateUserRequest";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): UpdateUserRequest;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): UpdateUserRequest;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): UpdateUserRequest;
    static equals(a: UpdateUserRequest | PlainMessage<UpdateUserRequest> | undefined, b: UpdateUserRequest | PlainMessage<UpdateUserRequest> | undefined): boolean;
}
/**
 * Result of an admin user update.
 *
 * @generated from message chatto.admin.v1.UpdateUserResponse
 */
export declare class UpdateUserResponse extends Message<UpdateUserResponse> {
    /**
     * Updated user profile.
     *
     * @generated from field: chatto.api.v1.User user = 1;
     */
    user?: User;
    /**
     * Updated admin member row.
     *
     * @generated from field: chatto.admin.v1.AdminMember member = 2;
     */
    member?: AdminMember;
    constructor(data?: PartialMessage<UpdateUserResponse>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.UpdateUserResponse";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): UpdateUserResponse;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): UpdateUserResponse;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): UpdateUserResponse;
    static equals(a: UpdateUserResponse | PlainMessage<UpdateUserResponse> | undefined, b: UpdateUserResponse | PlainMessage<UpdateUserResponse> | undefined): boolean;
}
/**
 * Request to update a user's password as a server-admin action.
 *
 * @generated from message chatto.admin.v1.UpdateUserPasswordRequest
 */
export declare class UpdateUserPasswordRequest extends Message<UpdateUserPasswordRequest> {
    /**
     * Target user ID.
     *
     * @generated from field: string user_id = 1;
     */
    userId: string;
    /**
     * New password. The server applies the same password policy as registration
     * and password reset.
     *
     * @generated from field: string password = 2;
     */
    password: string;
    constructor(data?: PartialMessage<UpdateUserPasswordRequest>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.UpdateUserPasswordRequest";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): UpdateUserPasswordRequest;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): UpdateUserPasswordRequest;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): UpdateUserPasswordRequest;
    static equals(a: UpdateUserPasswordRequest | PlainMessage<UpdateUserPasswordRequest> | undefined, b: UpdateUserPasswordRequest | PlainMessage<UpdateUserPasswordRequest> | undefined): boolean;
}
/**
 * Result of an admin password update.
 *
 * @generated from message chatto.admin.v1.UpdateUserPasswordResponse
 */
export declare class UpdateUserPasswordResponse extends Message<UpdateUserPasswordResponse> {
    /**
     * Updated admin member row.
     *
     * @generated from field: chatto.admin.v1.AdminMember member = 1;
     */
    member?: AdminMember;
    constructor(data?: PartialMessage<UpdateUserPasswordResponse>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.UpdateUserPasswordResponse";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): UpdateUserPasswordResponse;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): UpdateUserPasswordResponse;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): UpdateUserPasswordResponse;
    static equals(a: UpdateUserPasswordResponse | PlainMessage<UpdateUserPasswordResponse> | undefined, b: UpdateUserPasswordResponse | PlainMessage<UpdateUserPasswordResponse> | undefined): boolean;
}
/**
 * Request to clear a user's self-service username-change cooldown.
 *
 * @generated from message chatto.admin.v1.ClearUsernameCooldownRequest
 */
export declare class ClearUsernameCooldownRequest extends Message<ClearUsernameCooldownRequest> {
    /**
     * Target user ID.
     *
     * @generated from field: string user_id = 1;
     */
    userId: string;
    constructor(data?: PartialMessage<ClearUsernameCooldownRequest>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.ClearUsernameCooldownRequest";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): ClearUsernameCooldownRequest;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): ClearUsernameCooldownRequest;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): ClearUsernameCooldownRequest;
    static equals(a: ClearUsernameCooldownRequest | PlainMessage<ClearUsernameCooldownRequest> | undefined, b: ClearUsernameCooldownRequest | PlainMessage<ClearUsernameCooldownRequest> | undefined): boolean;
}
/**
 * Result of clearing a user's username-change cooldown.
 *
 * @generated from message chatto.admin.v1.ClearUsernameCooldownResponse
 */
export declare class ClearUsernameCooldownResponse extends Message<ClearUsernameCooldownResponse> {
    /**
     * True when the request completed.
     *
     * @generated from field: bool cleared = 1;
     */
    cleared: boolean;
    constructor(data?: PartialMessage<ClearUsernameCooldownResponse>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.ClearUsernameCooldownResponse";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): ClearUsernameCooldownResponse;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): ClearUsernameCooldownResponse;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): ClearUsernameCooldownResponse;
    static equals(a: ClearUsernameCooldownResponse | PlainMessage<ClearUsernameCooldownResponse> | undefined, b: ClearUsernameCooldownResponse | PlainMessage<ClearUsernameCooldownResponse> | undefined): boolean;
}
/**
 * Request to delete a user account as a server-admin action.
 *
 * @generated from message chatto.admin.v1.DeleteUserRequest
 */
export declare class DeleteUserRequest extends Message<DeleteUserRequest> {
    /**
     * Target user ID.
     *
     * @generated from field: string user_id = 1;
     */
    userId: string;
    /**
     * Current password proof for accounts with a password when the active
     * runtime credential is no longer fresh.
     *
     * @generated from field: string current_password = 2;
     */
    currentPassword: string;
    constructor(data?: PartialMessage<DeleteUserRequest>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.DeleteUserRequest";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): DeleteUserRequest;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): DeleteUserRequest;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): DeleteUserRequest;
    static equals(a: DeleteUserRequest | PlainMessage<DeleteUserRequest> | undefined, b: DeleteUserRequest | PlainMessage<DeleteUserRequest> | undefined): boolean;
}
/**
 * Result of deleting a user account.
 *
 * @generated from message chatto.admin.v1.DeleteUserResponse
 */
export declare class DeleteUserResponse extends Message<DeleteUserResponse> {
    /**
     * True when the user was deleted.
     *
     * @generated from field: bool deleted = 1;
     */
    deleted: boolean;
    constructor(data?: PartialMessage<DeleteUserResponse>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.DeleteUserResponse";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): DeleteUserResponse;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): DeleteUserResponse;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): DeleteUserResponse;
    static equals(a: DeleteUserResponse | PlainMessage<DeleteUserResponse> | undefined, b: DeleteUserResponse | PlainMessage<DeleteUserResponse> | undefined): boolean;
}
//# sourceMappingURL=members_pb.d.ts.map