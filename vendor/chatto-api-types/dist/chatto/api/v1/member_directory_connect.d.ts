import { BatchGetUsersRequest, BatchGetUsersResponse, GetUserRequest, GetUserResponse, ListUsersRequest, ListUsersResponse } from "./member_directory_pb.js";
import { MethodKind } from "@bufbuild/protobuf";
/**
 * Reads the authenticated server-wide user directory.
 *
 * @generated from service chatto.api.v1.UserService
 */
export declare const UserService: {
    readonly typeName: "chatto.api.v1.UserService";
    readonly methods: {
        /**
         * Lists users visible to the authenticated user. Admin-sensitive account
         * fields stay out of this public row shape.
         *
         * @generated from rpc chatto.api.v1.UserService.ListUsers
         */
        readonly listUsers: {
            readonly name: "ListUsers";
            readonly I: typeof ListUsersRequest;
            readonly O: typeof ListUsersResponse;
            readonly kind: MethodKind.Unary;
        };
        /**
         * Gets one visible user by user ID or login. Returns NOT_FOUND when the
         * target is unknown.
         *
         * @generated from rpc chatto.api.v1.UserService.GetUser
         */
        readonly getUser: {
            readonly name: "GetUser";
            readonly I: typeof GetUserRequest;
            readonly O: typeof GetUserResponse;
            readonly kind: MethodKind.Unary;
        };
        /**
         * Gets visible user rows for multiple stable user IDs. Unknown IDs are
         * omitted from the response.
         *
         * @generated from rpc chatto.api.v1.UserService.BatchGetUsers
         */
        readonly batchGetUsers: {
            readonly name: "BatchGetUsers";
            readonly I: typeof BatchGetUsersRequest;
            readonly O: typeof BatchGetUsersResponse;
            readonly kind: MethodKind.Unary;
        };
    };
};
//# sourceMappingURL=member_directory_connect.d.ts.map