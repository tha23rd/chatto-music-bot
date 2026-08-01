import { GetEventRequest, GetEventResponse, ListEventsRequest, ListEventsResponse, ListEventTypesRequest, ListEventTypesResponse } from "./event_log_pb.js";
import { MethodKind } from "@bufbuild/protobuf";
/**
 * Provides server-admin audit/event-log diagnostics.
 *
 * @generated from service chatto.admin.v1.AdminEventLogService
 */
export declare const AdminEventLogService: {
    readonly typeName: "chatto.admin.v1.AdminEventLogService";
    readonly methods: {
        /**
         * Lists durable EVT entries newest-first. Requires admin.view-audit.
         *
         * @generated from rpc chatto.admin.v1.AdminEventLogService.ListEvents
         */
        readonly listEvents: {
            readonly name: "ListEvents";
            readonly I: typeof ListEventsRequest;
            readonly O: typeof ListEventsResponse;
            readonly kind: MethodKind.Unary;
        };
        /**
         * Lists filterable event type names as a finite snapshot. Requires
         * admin.view-audit.
         *
         * @generated from rpc chatto.admin.v1.AdminEventLogService.ListEventTypes
         */
        readonly listEventTypes: {
            readonly name: "ListEventTypes";
            readonly I: typeof ListEventTypesRequest;
            readonly O: typeof ListEventTypesResponse;
            readonly kind: MethodKind.Unary;
        };
        /**
         * Reads one durable EVT entry by stream sequence. Requires admin.view-audit.
         * Returns NOT_FOUND when the requested sequence does not exist.
         *
         * @generated from rpc chatto.admin.v1.AdminEventLogService.GetEvent
         */
        readonly getEvent: {
            readonly name: "GetEvent";
            readonly I: typeof GetEventRequest;
            readonly O: typeof GetEventResponse;
            readonly kind: MethodKind.Unary;
        };
    };
};
//# sourceMappingURL=event_log_connect.d.ts.map