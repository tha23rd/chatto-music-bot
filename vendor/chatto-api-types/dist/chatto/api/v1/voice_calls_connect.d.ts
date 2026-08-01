import { BatchGetActiveCallsRequest, BatchGetActiveCallsResponse, GetActiveCallRequest, GetActiveCallResponse, GetCallTokenRequest, GetCallTokenResponse, JoinCallRequest, JoinCallResponse, LeaveCallRequest, LeaveCallResponse, ListActiveCallsRequest, ListActiveCallsResponse, ListCallParticipantsRequest, ListCallParticipantsResponse } from "./voice_calls_pb.js";
import { MethodKind } from "@bufbuild/protobuf";
/**
 * Voice-call request/response APIs backed by Chatto call-state projections.
 *
 * @generated from service chatto.api.v1.VoiceCallService
 */
export declare const VoiceCallService: {
    readonly typeName: "chatto.api.v1.VoiceCallService";
    readonly methods: {
        /**
         * Lists member rooms that currently have active calls as a finite
         * runtime snapshot. Rooms the caller is not a member of are omitted.
         *
         * Returns an empty list when LiveKit is not configured.
         *
         * @generated from rpc chatto.api.v1.VoiceCallService.ListActiveCalls
         */
        readonly listActiveCalls: {
            readonly name: "ListActiveCalls";
            readonly I: typeof ListActiveCallsRequest;
            readonly O: typeof ListActiveCallsResponse;
            readonly kind: MethodKind.Unary;
        };
        /**
         * Gets the current active call snapshot for one room.
         *
         * The caller must be a member of the room. Returns NOT_FOUND when the room
         * does not exist, currently has no active call, or voice calls are not
         * configured. The returned call_id lets clients ignore stale realtime call
         * events from previous calls in the same room.
         *
         * @generated from rpc chatto.api.v1.VoiceCallService.GetActiveCall
         */
        readonly getActiveCall: {
            readonly name: "GetActiveCall";
            readonly I: typeof GetActiveCallRequest;
            readonly O: typeof GetActiveCallResponse;
            readonly kind: MethodKind.Unary;
        };
        /**
         * Gets current active call snapshots for many rooms.
         *
         * Rooms that do not exist, are inaccessible, or currently have no active call
         * are omitted. Results preserve first-seen request order and repeated room
         * IDs are de-duplicated. Returns an empty list when LiveKit is not configured.
         *
         * @generated from rpc chatto.api.v1.VoiceCallService.BatchGetActiveCalls
         */
        readonly batchGetActiveCalls: {
            readonly name: "BatchGetActiveCalls";
            readonly I: typeof BatchGetActiveCallsRequest;
            readonly O: typeof BatchGetActiveCallsResponse;
            readonly kind: MethodKind.Unary;
        };
        /**
         * Lists participants currently observed in a room's active call as a finite
         * runtime snapshot.
         *
         * The caller must be a member of the room.
         * Returns NOT_FOUND when the room does not exist and PERMISSION_DENIED when
         * the caller is not a room member.
         *
         * @generated from rpc chatto.api.v1.VoiceCallService.ListCallParticipants
         */
        readonly listCallParticipants: {
            readonly name: "ListCallParticipants";
            readonly I: typeof ListCallParticipantsRequest;
            readonly O: typeof ListCallParticipantsResponse;
            readonly kind: MethodKind.Unary;
        };
        /**
         * Records the caller's intent to join a room call.
         *
         * Returns joined=false when LiveKit is not configured.
         *
         * @generated from rpc chatto.api.v1.VoiceCallService.JoinCall
         */
        readonly joinCall: {
            readonly name: "JoinCall";
            readonly I: typeof JoinCallRequest;
            readonly O: typeof JoinCallResponse;
            readonly kind: MethodKind.Unary;
        };
        /**
         * Issues a LiveKit token for joining the room's active call.
         *
         * The caller must be a member of the room and a call must already be active.
         * Returns NOT_FOUND when the room does not exist, PERMISSION_DENIED when the
         * caller is not a room member, and FAILED_PRECONDITION when no call is active
         * or voice and video calls are not configured.
         *
         * @generated from rpc chatto.api.v1.VoiceCallService.GetCallToken
         */
        readonly getCallToken: {
            readonly name: "GetCallToken";
            readonly I: typeof GetCallTokenRequest;
            readonly O: typeof GetCallTokenResponse;
            readonly kind: MethodKind.Unary;
        };
        /**
         * Records the caller's intent to leave a room call.
         *
         * Returns left=false when LiveKit is not configured.
         *
         * @generated from rpc chatto.api.v1.VoiceCallService.LeaveCall
         */
        readonly leaveCall: {
            readonly name: "LeaveCall";
            readonly I: typeof LeaveCallRequest;
            readonly O: typeof LeaveCallResponse;
            readonly kind: MethodKind.Unary;
        };
    };
};
//# sourceMappingURL=voice_calls_connect.d.ts.map