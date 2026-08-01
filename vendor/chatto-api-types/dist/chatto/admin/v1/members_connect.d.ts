import { AssignRoleRequest, AssignRoleResponse, BatchGetMembersRequest, BatchGetMembersResponse, ClearUsernameCooldownRequest, ClearUsernameCooldownResponse, DeleteUserRequest, DeleteUserResponse, GetMemberRequest, GetMemberResponse, ListMembersRequest, ListMembersResponse, RevokeRoleRequest, RevokeRoleResponse, UpdateUserPasswordRequest, UpdateUserPasswordResponse, UpdateUserRequest, UpdateUserResponse } from "./members_pb.js";
import { MethodKind } from "@bufbuild/protobuf";
/**
 * Server-admin user management commands and member-detail reads.
 *
 * @generated from service chatto.admin.v1.AdminUserService
 */
export declare const AdminUserService: {
    readonly typeName: "chatto.admin.v1.AdminUserService";
    readonly methods: {
        /**
         * Lists server members for the admin members screen. Requires
         * admin.view-users.
         *
         * @generated from rpc chatto.admin.v1.AdminUserService.ListMembers
         */
        readonly listMembers: {
            readonly name: "ListMembers";
            readonly I: typeof ListMembersRequest;
            readonly O: typeof ListMembersResponse;
            readonly kind: MethodKind.Unary;
        };
        /**
         * Gets one server member plus role/permission metadata for admin details.
         * Requires admin.view-users. Returns NOT_FOUND when the user does not exist.
         *
         * @generated from rpc chatto.admin.v1.AdminUserService.GetMember
         */
        readonly getMember: {
            readonly name: "GetMember";
            readonly I: typeof GetMemberRequest;
            readonly O: typeof GetMemberResponse;
            readonly kind: MethodKind.Unary;
        };
        /**
         * Gets server member rows for multiple users. Requires admin.view-users.
         *
         * @generated from rpc chatto.admin.v1.AdminUserService.BatchGetMembers
         */
        readonly batchGetMembers: {
            readonly name: "BatchGetMembers";
            readonly I: typeof BatchGetMembersRequest;
            readonly O: typeof BatchGetMembersResponse;
            readonly kind: MethodKind.Unary;
        };
        /**
         * Assigns a role to a user. Requires role.assign, and non-owner callers may
         * only assign roles whose granted authority they already possess.
         *
         * @generated from rpc chatto.admin.v1.AdminUserService.AssignRole
         */
        readonly assignRole: {
            readonly name: "AssignRole";
            readonly I: typeof AssignRoleRequest;
            readonly O: typeof AssignRoleResponse;
            readonly kind: MethodKind.Unary;
        };
        /**
         * Revokes a role from a user. Requires role.assign, and non-owner callers may
         * only revoke roles whose permission decisions are within their authority.
         *
         * @generated from rpc chatto.admin.v1.AdminUserService.RevokeRole
         */
        readonly revokeRole: {
            readonly name: "RevokeRole";
            readonly I: typeof RevokeRoleRequest;
            readonly O: typeof RevokeRoleResponse;
            readonly kind: MethodKind.Unary;
        };
        /**
         * Updates another user's login and/or display name as an admin action.
         * Requires user.manage-accounts; the caller cannot target their own account.
         *
         * @generated from rpc chatto.admin.v1.AdminUserService.UpdateUser
         */
        readonly updateUser: {
            readonly name: "UpdateUser";
            readonly I: typeof UpdateUserRequest;
            readonly O: typeof UpdateUserResponse;
            readonly kind: MethodKind.Unary;
        };
        /**
         * Updates another user's password as an admin action. Requires
         * user.manage-accounts and a fresh credential for the caller; the caller
         * cannot target their own account.
         *
         * @generated from rpc chatto.admin.v1.AdminUserService.UpdateUserPassword
         */
        readonly updateUserPassword: {
            readonly name: "UpdateUserPassword";
            readonly I: typeof UpdateUserPasswordRequest;
            readonly O: typeof UpdateUserPasswordResponse;
            readonly kind: MethodKind.Unary;
        };
        /**
         * Clears the target user's self-service username-change cooldown. Requires
         * user.manage-accounts.
         *
         * @generated from rpc chatto.admin.v1.AdminUserService.ClearUsernameCooldown
         */
        readonly clearUsernameCooldown: {
            readonly name: "ClearUsernameCooldown";
            readonly I: typeof ClearUsernameCooldownRequest;
            readonly O: typeof ClearUsernameCooldownResponse;
            readonly kind: MethodKind.Unary;
        };
        /**
         * Deletes a user account as an admin action. Requires user.delete-any for
         * other users, user.delete-self for the caller, and a fresh credential for
         * the caller.
         *
         * @generated from rpc chatto.admin.v1.AdminUserService.DeleteUser
         */
        readonly deleteUser: {
            readonly name: "DeleteUser";
            readonly I: typeof DeleteUserRequest;
            readonly O: typeof DeleteUserResponse;
            readonly kind: MethodKind.Unary;
        };
    };
};
//# sourceMappingURL=members_connect.d.ts.map