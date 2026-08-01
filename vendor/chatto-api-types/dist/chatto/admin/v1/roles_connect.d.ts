import { CreateRoleRequest, CreateRoleResponse, DeleteRoleRequest, DeleteRoleResponse, GetRoleRequest, GetRoleResponse, ListRolesRequest, ListRolesResponse, ReorderRolesRequest, ReorderRolesResponse, UpdateRoleRequest, UpdateRoleResponse } from "./roles_pb.js";
import { MethodKind } from "@bufbuild/protobuf";
/**
 * Provides authenticated role reads and administrative role definition changes.
 *
 * @generated from service chatto.admin.v1.AdminRoleService
 */
export declare const AdminRoleService: {
    readonly typeName: "chatto.admin.v1.AdminRoleService";
    readonly methods: {
        /**
         * Lists the role catalog including permission arrays as a finite snapshot.
         * Requires an authenticated user. This intentionally includes permission
         * arrays for clients that need to show a user's assigned roles and their
         * effects; use chatto.api.v1.RoleService for lightweight catalog rendering.
         *
         * @generated from rpc chatto.admin.v1.AdminRoleService.ListRoles
         */
        readonly listRoles: {
            readonly name: "ListRoles";
            readonly I: typeof ListRolesRequest;
            readonly O: typeof ListRolesResponse;
            readonly kind: MethodKind.Unary;
        };
        /**
         * Gets one role plus admin detail metadata. Returns NOT_FOUND when the
         * role does not exist. Requires an authenticated user; the assigned-user
         * roster is empty unless the caller may assign roles.
         *
         * @generated from rpc chatto.admin.v1.AdminRoleService.GetRole
         */
        readonly getRole: {
            readonly name: "GetRole";
            readonly I: typeof GetRoleRequest;
            readonly O: typeof GetRoleResponse;
            readonly kind: MethodKind.Unary;
        };
        /**
         * Creates a custom role. Requires role.manage.
         *
         * @generated from rpc chatto.admin.v1.AdminRoleService.CreateRole
         */
        readonly createRole: {
            readonly name: "CreateRole";
            readonly I: typeof CreateRoleRequest;
            readonly O: typeof CreateRoleResponse;
            readonly kind: MethodKind.Unary;
        };
        /**
         * Updates role metadata. Requires role.manage.
         *
         * @generated from rpc chatto.admin.v1.AdminRoleService.UpdateRole
         */
        readonly updateRole: {
            readonly name: "UpdateRole";
            readonly I: typeof UpdateRoleRequest;
            readonly O: typeof UpdateRoleResponse;
            readonly kind: MethodKind.Unary;
        };
        /**
         * Deletes a custom role. Requires role.manage.
         *
         * @generated from rpc chatto.admin.v1.AdminRoleService.DeleteRole
         */
        readonly deleteRole: {
            readonly name: "DeleteRole";
            readonly I: typeof DeleteRoleRequest;
            readonly O: typeof DeleteRoleResponse;
            readonly kind: MethodKind.Unary;
        };
        /**
         * Replaces the custom role order. Requires role.manage.
         *
         * @generated from rpc chatto.admin.v1.AdminRoleService.ReorderRoles
         */
        readonly reorderRoles: {
            readonly name: "ReorderRoles";
            readonly I: typeof ReorderRolesRequest;
            readonly O: typeof ReorderRolesResponse;
            readonly kind: MethodKind.Unary;
        };
    };
};
//# sourceMappingURL=roles_connect.d.ts.map