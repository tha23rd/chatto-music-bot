import { BatchGetRolesRequest, BatchGetRolesResponse, GetRoleRequest, GetRoleResponse, ListRolesRequest, ListRolesResponse } from "./roles_pb.js";
import { MethodKind } from "@bufbuild/protobuf";
/**
 * Provides authenticated reads for public role metadata.
 *
 * @generated from service chatto.api.v1.RoleService
 */
export declare const RoleService: {
    readonly typeName: "chatto.api.v1.RoleService";
    readonly methods: {
        /**
         * Lists the current role catalog as a finite snapshot. Requires an
         * authenticated user.
         *
         * @generated from rpc chatto.api.v1.RoleService.ListRoles
         */
        readonly listRoles: {
            readonly name: "ListRoles";
            readonly I: typeof ListRolesRequest;
            readonly O: typeof ListRolesResponse;
            readonly kind: MethodKind.Unary;
        };
        /**
         * Gets one public role by stable name. Returns NOT_FOUND when the role is
         * unknown.
         *
         * @generated from rpc chatto.api.v1.RoleService.GetRole
         */
        readonly getRole: {
            readonly name: "GetRole";
            readonly I: typeof GetRoleRequest;
            readonly O: typeof GetRoleResponse;
            readonly kind: MethodKind.Unary;
        };
        /**
         * Gets public role records for multiple role names referenced by member rows,
         * mentions, or integration clients.
         *
         * @generated from rpc chatto.api.v1.RoleService.BatchGetRoles
         */
        readonly batchGetRoles: {
            readonly name: "BatchGetRoles";
            readonly I: typeof BatchGetRolesRequest;
            readonly O: typeof BatchGetRolesResponse;
            readonly kind: MethodKind.Unary;
        };
    };
};
//# sourceMappingURL=roles_connect.d.ts.map