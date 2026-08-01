import { DeleteAvatarRequest, DeleteAvatarResponse, DeleteMyAccountRequest, DeleteMyAccountResponse, RequestAccountDeletionRequest, RequestAccountDeletionResponse, UpdatePasswordRequest, UpdatePasswordResponse, UpdateProfileRequest, UpdateProfileResponse, UpdateSettingsRequest, UpdateSettingsResponse, UploadAvatarRequest, UploadAvatarResponse } from "./account_pb.js";
import { MethodIdempotency, MethodKind } from "@bufbuild/protobuf";
import { DisconnectExternalIdentityRequest, DisconnectExternalIdentityResponse, ListExternalIdentitiesRequest, ListExternalIdentitiesResponse, StartExternalIdentityLinkRequest, StartExternalIdentityLinkResponse } from "./external_identities_pb.js";
import { UpdatePresenceRequest, UpdatePresenceResponse } from "./presence_pb.js";
import { DeleteCustomStatusRequest, DeleteCustomStatusResponse, UpdateCustomStatusRequest, UpdateCustomStatusResponse } from "./user_status_pb.js";
/**
 * Self-service account, profile, avatar, display preference, presence,
 * custom-status, external identity, and account lifecycle commands for the
 * authenticated user.
 *
 * @generated from service chatto.api.v1.MyAccountService
 */
export declare const MyAccountService: {
    readonly typeName: "chatto.api.v1.MyAccountService";
    readonly methods: {
        /**
         * Updates the authenticated user's login and/or display name.
         *
         * @generated from rpc chatto.api.v1.MyAccountService.UpdateProfile
         */
        readonly updateProfile: {
            readonly name: "UpdateProfile";
            readonly I: typeof UpdateProfileRequest;
            readonly O: typeof UpdateProfileResponse;
            readonly kind: MethodKind.Unary;
        };
        /**
         * Uploads and sets the authenticated user's avatar.
         *
         * @generated from rpc chatto.api.v1.MyAccountService.UploadAvatar
         */
        readonly uploadAvatar: {
            readonly name: "UploadAvatar";
            readonly I: typeof UploadAvatarRequest;
            readonly O: typeof UploadAvatarResponse;
            readonly kind: MethodKind.Unary;
        };
        /**
         * Deletes the authenticated user's avatar. The call is idempotent.
         *
         * @generated from rpc chatto.api.v1.MyAccountService.DeleteAvatar
         */
        readonly deleteAvatar: {
            readonly name: "DeleteAvatar";
            readonly I: typeof DeleteAvatarRequest;
            readonly O: typeof DeleteAvatarResponse;
            readonly kind: MethodKind.Unary;
            readonly idempotency: MethodIdempotency.Idempotent;
        };
        /**
         * Updates or adds the authenticated user's password.
         *
         * @generated from rpc chatto.api.v1.MyAccountService.UpdatePassword
         */
        readonly updatePassword: {
            readonly name: "UpdatePassword";
            readonly I: typeof UpdatePasswordRequest;
            readonly O: typeof UpdatePasswordResponse;
            readonly kind: MethodKind.Unary;
        };
        /**
         * Updates the authenticated user's display preferences.
         *
         * @generated from rpc chatto.api.v1.MyAccountService.UpdateSettings
         */
        readonly updateSettings: {
            readonly name: "UpdateSettings";
            readonly I: typeof UpdateSettingsRequest;
            readonly O: typeof UpdateSettingsResponse;
            readonly kind: MethodKind.Unary;
        };
        /**
         * Lists configured external identity providers and identities linked to the
         * authenticated account.
         *
         * @generated from rpc chatto.api.v1.MyAccountService.ListExternalIdentities
         */
        readonly listExternalIdentities: {
            readonly name: "ListExternalIdentities";
            readonly I: typeof ListExternalIdentitiesRequest;
            readonly O: typeof ListExternalIdentitiesResponse;
            readonly kind: MethodKind.Unary;
        };
        /**
         * Creates a short-lived browser handoff URL for linking a provider identity
         * to the authenticated account. The provider callback completes through
         * chatto.auth.v1.ExternalIdentityAuthService.ConfirmExternalIdentityLink.
         *
         * @generated from rpc chatto.api.v1.MyAccountService.StartExternalIdentityLink
         */
        readonly startExternalIdentityLink: {
            readonly name: "StartExternalIdentityLink";
            readonly I: typeof StartExternalIdentityLinkRequest;
            readonly O: typeof StartExternalIdentityLinkResponse;
            readonly kind: MethodKind.Unary;
        };
        /**
         * Disconnects a provider identity from the authenticated account.
         *
         * @generated from rpc chatto.api.v1.MyAccountService.DisconnectExternalIdentity
         */
        readonly disconnectExternalIdentity: {
            readonly name: "DisconnectExternalIdentity";
            readonly I: typeof DisconnectExternalIdentityRequest;
            readonly O: typeof DisconnectExternalIdentityResponse;
            readonly kind: MethodKind.Unary;
        };
        /**
         * Updates the current user's live presence status. This state is transient:
         * clients should refresh it periodically while visible, and should stop
         * calling this RPC when the user chooses to appear offline.
         *
         * @generated from rpc chatto.api.v1.MyAccountService.UpdatePresence
         */
        readonly updatePresence: {
            readonly name: "UpdatePresence";
            readonly I: typeof UpdatePresenceRequest;
            readonly O: typeof UpdatePresenceResponse;
            readonly kind: MethodKind.Unary;
        };
        /**
         * Updates or replaces the current user's custom status. Emoji and text are
         * required, and expires_at must be omitted or in the future.
         *
         * @generated from rpc chatto.api.v1.MyAccountService.UpdateCustomStatus
         */
        readonly updateCustomStatus: {
            readonly name: "UpdateCustomStatus";
            readonly I: typeof UpdateCustomStatusRequest;
            readonly O: typeof UpdateCustomStatusResponse;
            readonly kind: MethodKind.Unary;
        };
        /**
         * Deletes the current user's custom status. The call is idempotent and returns
         * the resulting empty status state.
         *
         * @generated from rpc chatto.api.v1.MyAccountService.DeleteCustomStatus
         */
        readonly deleteCustomStatus: {
            readonly name: "DeleteCustomStatus";
            readonly I: typeof DeleteCustomStatusRequest;
            readonly O: typeof DeleteCustomStatusResponse;
            readonly kind: MethodKind.Unary;
            readonly idempotency: MethodIdempotency.Idempotent;
        };
        /**
         * Issues a short-lived token used to confirm self-deletion.
         *
         * @generated from rpc chatto.api.v1.MyAccountService.RequestAccountDeletion
         */
        readonly requestAccountDeletion: {
            readonly name: "RequestAccountDeletion";
            readonly I: typeof RequestAccountDeletionRequest;
            readonly O: typeof RequestAccountDeletionResponse;
            readonly kind: MethodKind.Unary;
        };
        /**
         * Permanently deletes the authenticated account after token validation.
         *
         * @generated from rpc chatto.api.v1.MyAccountService.DeleteMyAccount
         */
        readonly deleteMyAccount: {
            readonly name: "DeleteMyAccount";
            readonly I: typeof DeleteMyAccountRequest;
            readonly O: typeof DeleteMyAccountResponse;
            readonly kind: MethodKind.Unary;
        };
    };
};
//# sourceMappingURL=account_connect.d.ts.map