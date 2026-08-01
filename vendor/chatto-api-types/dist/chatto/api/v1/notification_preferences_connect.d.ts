import { GetNotificationPreferenceResponse, GetRoomNotificationPreferenceRequest, GetServerNotificationPreferenceRequest, UpdateNotificationPreferenceResponse, UpdateRoomNotificationPreferenceRequest, UpdateServerNotificationPreferenceRequest } from "./notification_preferences_pb.js";
import { MethodKind } from "@bufbuild/protobuf";
/**
 * Reads and updates per-room notification preferences for the current user.
 *
 * @generated from service chatto.api.v1.NotificationPreferencesService
 */
export declare const NotificationPreferencesService: {
    readonly typeName: "chatto.api.v1.NotificationPreferencesService";
    readonly methods: {
        /**
         * Returns the current user's explicit and effective server notification level.
         *
         * @generated from rpc chatto.api.v1.NotificationPreferencesService.GetServerNotificationPreference
         */
        readonly getServerNotificationPreference: {
            readonly name: "GetServerNotificationPreference";
            readonly I: typeof GetServerNotificationPreferenceRequest;
            readonly O: typeof GetNotificationPreferenceResponse;
            readonly kind: MethodKind.Unary;
        };
        /**
         * Updates the current user's explicit server notification level and returns the
         * resulting stored and effective levels.
         *
         * @generated from rpc chatto.api.v1.NotificationPreferencesService.UpdateServerNotificationPreference
         */
        readonly updateServerNotificationPreference: {
            readonly name: "UpdateServerNotificationPreference";
            readonly I: typeof UpdateServerNotificationPreferenceRequest;
            readonly O: typeof UpdateNotificationPreferenceResponse;
            readonly kind: MethodKind.Unary;
        };
        /**
         * Returns the current user's explicit and effective notification level for a
         * room. Use this before rendering room notification controls so the UI can
         * distinguish inherited defaults from an explicit room override. Returns
         * NOT_FOUND when the room does not exist and PERMISSION_DENIED when the room
         * exists but is inaccessible to the caller.
         *
         * @generated from rpc chatto.api.v1.NotificationPreferencesService.GetRoomNotificationPreference
         */
        readonly getRoomNotificationPreference: {
            readonly name: "GetRoomNotificationPreference";
            readonly I: typeof GetRoomNotificationPreferenceRequest;
            readonly O: typeof GetNotificationPreferenceResponse;
            readonly kind: MethodKind.Unary;
        };
        /**
         * Updates the current user's explicit notification level for a room and returns
         * the resulting stored and effective levels.
         *
         * @generated from rpc chatto.api.v1.NotificationPreferencesService.UpdateRoomNotificationPreference
         */
        readonly updateRoomNotificationPreference: {
            readonly name: "UpdateRoomNotificationPreference";
            readonly I: typeof UpdateRoomNotificationPreferenceRequest;
            readonly O: typeof UpdateNotificationPreferenceResponse;
            readonly kind: MethodKind.Unary;
        };
    };
};
//# sourceMappingURL=notification_preferences_connect.d.ts.map