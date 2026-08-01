import { GetServerRequest, GetServerResponse } from "./server_pb.js";
import { MethodIdempotency, MethodKind } from "@bufbuild/protobuf";
/**
 * Provides unauthenticated server discovery metadata.
 *
 * @generated from service chatto.discovery.v1.ServerDiscoveryService
 */
export declare const ServerDiscoveryService: {
    readonly typeName: "chatto.discovery.v1.ServerDiscoveryService";
    readonly methods: {
        /**
         * Returns public server metadata, branding, registration status, and login
         * provider information. This fully public RPC is available before login so
         * clients can render the first server screen and authentication choices.
         *
         * @generated from rpc chatto.discovery.v1.ServerDiscoveryService.GetServer
         */
        readonly getServer: {
            readonly name: "GetServer";
            readonly I: typeof GetServerRequest;
            readonly O: typeof GetServerResponse;
            readonly kind: MethodKind.Unary;
            readonly idempotency: MethodIdempotency.NoSideEffects;
        };
    };
};
//# sourceMappingURL=server_connect.d.ts.map