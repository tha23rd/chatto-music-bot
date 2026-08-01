import { GetSystemInfoRequest, GetSystemInfoResponse } from "./diagnostics_pb.js";
import { MethodKind } from "@bufbuild/protobuf";
/**
 * Provides server diagnostics for the admin system page.
 *
 * @generated from service chatto.admin.v1.AdminDiagnosticsService
 */
export declare const AdminDiagnosticsService: {
    readonly typeName: "chatto.admin.v1.AdminDiagnosticsService";
    readonly methods: {
        /**
         * Returns broker, JetStream, and projection diagnostics. Requires the
         * server owner role.
         *
         * @generated from rpc chatto.admin.v1.AdminDiagnosticsService.GetSystemInfo
         */
        readonly getSystemInfo: {
            readonly name: "GetSystemInfo";
            readonly I: typeof GetSystemInfoRequest;
            readonly O: typeof GetSystemInfoResponse;
            readonly kind: MethodKind.Unary;
        };
    };
};
//# sourceMappingURL=diagnostics_connect.d.ts.map