import { ExplainPermissionsRequest, ExplainPermissionsResponse, GetRolePermissionMatrixRequest, GetRolePermissionMatrixResponse, GetRolePermissionTierMatrixRequest, GetRolePermissionTierMatrixResponse, GetUserPermissionMatrixRequest, GetUserPermissionMatrixResponse, ListRolePermissionDecisionsRequest, ListRolePermissionDecisionsResponse, ListUserPermissionDecisionsRequest, ListUserPermissionDecisionsResponse, SetRolePermissionRequest, SetRolePermissionResponse, SetUserPermissionRequest, SetUserPermissionResponse } from "./permissions_pb.js";
import { MethodKind } from "@bufbuild/protobuf";
/**
 * Provides permission matrix reads and admin permission writes.
 *
 * @generated from service chatto.admin.v1.AdminPermissionService
 */
export declare const AdminPermissionService: {
    readonly typeName: "chatto.admin.v1.AdminPermissionService";
    readonly methods: {
        /**
         * Gets the role-permission matrix for a single tier. Server scope requires
         * role.manage; group and room scopes require role.manage or effective
         * room.manage at the requested resource.
         *
         * @generated from rpc chatto.admin.v1.AdminPermissionService.GetRolePermissionTierMatrix
         */
        readonly getRolePermissionTierMatrix: {
            readonly name: "GetRolePermissionTierMatrix";
            readonly I: typeof GetRolePermissionTierMatrixRequest;
            readonly O: typeof GetRolePermissionTierMatrixResponse;
            readonly kind: MethodKind.Unary;
        };
        /**
         * Gets one role's full permission matrix. Requires role.manage. Returns
         * NOT_FOUND when the role does not exist.
         *
         * @generated from rpc chatto.admin.v1.AdminPermissionService.GetRolePermissionMatrix
         */
        readonly getRolePermissionMatrix: {
            readonly name: "GetRolePermissionMatrix";
            readonly I: typeof GetRolePermissionMatrixRequest;
            readonly O: typeof GetRolePermissionMatrixResponse;
            readonly kind: MethodKind.Unary;
        };
        /**
         * Lists one role's permission decisions as resource-oriented rows. Requires
         * role.manage. Returns NOT_FOUND when the role does not exist.
         *
         * @generated from rpc chatto.admin.v1.AdminPermissionService.ListRolePermissionDecisions
         */
        readonly listRolePermissionDecisions: {
            readonly name: "ListRolePermissionDecisions";
            readonly I: typeof ListRolePermissionDecisionsRequest;
            readonly O: typeof ListRolePermissionDecisionsResponse;
            readonly kind: MethodKind.Unary;
        };
        /**
         * Gets one user's full permission matrix. Requires user.manage-permissions.
         * Returns NOT_FOUND when the user does not exist.
         *
         * @generated from rpc chatto.admin.v1.AdminPermissionService.GetUserPermissionMatrix
         */
        readonly getUserPermissionMatrix: {
            readonly name: "GetUserPermissionMatrix";
            readonly I: typeof GetUserPermissionMatrixRequest;
            readonly O: typeof GetUserPermissionMatrixResponse;
            readonly kind: MethodKind.Unary;
        };
        /**
         * Lists one user's permission decisions as resource-oriented rows. Requires
         * user.manage-permissions. Returns NOT_FOUND when the user does not exist.
         *
         * @generated from rpc chatto.admin.v1.AdminPermissionService.ListUserPermissionDecisions
         */
        readonly listUserPermissionDecisions: {
            readonly name: "ListUserPermissionDecisions";
            readonly I: typeof ListUserPermissionDecisionsRequest;
            readonly O: typeof ListUserPermissionDecisionsResponse;
            readonly kind: MethodKind.Unary;
        };
        /**
         * Explains permission resolution for another user. Requires role.manage.
         *
         * @generated from rpc chatto.admin.v1.AdminPermissionService.ExplainPermissions
         */
        readonly explainPermissions: {
            readonly name: "ExplainPermissions";
            readonly I: typeof ExplainPermissionsRequest;
            readonly O: typeof ExplainPermissionsResponse;
            readonly kind: MethodKind.Unary;
        };
        /**
         * Sets one role permission decision. Server scope requires role.manage;
         * group and room scopes also accept effective room.manage at that resource.
         *
         * @generated from rpc chatto.admin.v1.AdminPermissionService.SetRolePermission
         */
        readonly setRolePermission: {
            readonly name: "SetRolePermission";
            readonly I: typeof SetRolePermissionRequest;
            readonly O: typeof SetRolePermissionResponse;
            readonly kind: MethodKind.Unary;
        };
        /**
         * Sets one user permission decision. Requires user.manage-permissions.
         *
         * @generated from rpc chatto.admin.v1.AdminPermissionService.SetUserPermission
         */
        readonly setUserPermission: {
            readonly name: "SetUserPermission";
            readonly I: typeof SetUserPermissionRequest;
            readonly O: typeof SetUserPermissionResponse;
            readonly kind: MethodKind.Unary;
        };
    };
};
//# sourceMappingURL=permissions_connect.d.ts.map