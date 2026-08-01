import { GetMotdRequest, GetMotdResponse, GetRuntimeConfigRequest, GetRuntimeConfigResponse } from "./server_state_pb.js";
import { MethodKind } from "@bufbuild/protobuf";
/**
 * Provides authenticated server-wide reads.
 *
 * @generated from service chatto.api.v1.ServerService
 */
export declare const ServerService: {
    readonly typeName: "chatto.api.v1.ServerService";
    readonly methods: {
        /**
         * Returns the authenticated message of the day.
         *
         * @generated from rpc chatto.api.v1.ServerService.GetMotd
         */
        readonly getMotd: {
            readonly name: "GetMotd";
            readonly I: typeof GetMotdRequest;
            readonly O: typeof GetMotdResponse;
            readonly kind: MethodKind.Unary;
        };
        /**
         * Returns authenticated runtime settings used by clients.
         *
         * @generated from rpc chatto.api.v1.ServerService.GetRuntimeConfig
         */
        readonly getRuntimeConfig: {
            readonly name: "GetRuntimeConfig";
            readonly I: typeof GetRuntimeConfigRequest;
            readonly O: typeof GetRuntimeConfigResponse;
            readonly kind: MethodKind.Unary;
        };
    };
};
//# sourceMappingURL=server_state_connect.d.ts.map