import { GetStatusRequest, GetStatusResponse, SearchMessagesRequest, SearchMessagesResponse } from "./message_search_pb.js";
import { MethodKind } from "@bufbuild/protobuf";
/**
 * Searches current message content visible to an authenticated user.
 *
 * @generated from service chatto.api.v1.MessageSearchService
 */
export declare const MessageSearchService: {
    readonly typeName: "chatto.api.v1.MessageSearchService";
    readonly methods: {
        /**
         * Reports whether the operator enabled Search and whether its provider can
         * currently answer. This method remains available when Search is disabled.
         *
         * @generated from rpc chatto.api.v1.MessageSearchService.GetStatus
         */
        readonly getStatus: {
            readonly name: "GetStatus";
            readonly I: typeof GetStatusRequest;
            readonly O: typeof GetStatusResponse;
            readonly kind: MethodKind.Unary;
        };
        /**
         * Searches current message bodies. Results are authorized and hydrated from
         * current Chatto state after provider matching. Returns FAILED_PRECONDITION
         * when Search is disabled and UNAVAILABLE when its provider is not ready.
         *
         * @generated from rpc chatto.api.v1.MessageSearchService.SearchMessages
         */
        readonly searchMessages: {
            readonly name: "SearchMessages";
            readonly I: typeof SearchMessagesRequest;
            readonly O: typeof SearchMessagesResponse;
            readonly kind: MethodKind.Unary;
        };
    };
};
//# sourceMappingURL=message_search_connect.d.ts.map