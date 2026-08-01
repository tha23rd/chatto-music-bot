import { CancelExternalIdentityFlowRequest, CancelExternalIdentityFlowResponse, ConfirmExternalIdentityLinkRequest, ConfirmExternalIdentityLinkResponse, CreateExternalIdentityAccountRequest, CreateExternalIdentityAccountResponse, GetPendingExternalIdentityRequest, GetPendingExternalIdentityResponse } from "./external_identity_auth_pb.js";
import { MethodKind } from "@bufbuild/protobuf";
/**
 * Public external identity authentication operations.
 *
 * @generated from service chatto.auth.v1.ExternalIdentityAuthService
 */
export declare const ExternalIdentityAuthService: {
    readonly typeName: "chatto.auth.v1.ExternalIdentityAuthService";
    readonly methods: {
        /**
         * Reads safe metadata for a pending create/link flow. This public RPC
         * requires a valid pending-flow capability token and returns NOT_FOUND when
         * the token is unknown or expired.
         *
         * @generated from rpc chatto.auth.v1.ExternalIdentityAuthService.GetPendingExternalIdentity
         */
        readonly getPendingExternalIdentity: {
            readonly name: "GetPendingExternalIdentity";
            readonly I: typeof GetPendingExternalIdentityRequest;
            readonly O: typeof GetPendingExternalIdentityResponse;
            readonly kind: MethodKind.Unary;
        };
        /**
         * Creates a passwordless account from a pending provider identity. This
         * public RPC requires a valid create-flow capability token.
         *
         * @generated from rpc chatto.auth.v1.ExternalIdentityAuthService.CreateExternalIdentityAccount
         */
        readonly createExternalIdentityAccount: {
            readonly name: "CreateExternalIdentityAccount";
            readonly I: typeof CreateExternalIdentityAccountRequest;
            readonly O: typeof CreateExternalIdentityAccountResponse;
            readonly kind: MethodKind.Unary;
        };
        /**
         * Links a provider identity using a pending link-flow capability token. This
         * public RPC requires a valid link-flow capability token.
         *
         * @generated from rpc chatto.auth.v1.ExternalIdentityAuthService.ConfirmExternalIdentityLink
         */
        readonly confirmExternalIdentityLink: {
            readonly name: "ConfirmExternalIdentityLink";
            readonly I: typeof ConfirmExternalIdentityLinkRequest;
            readonly O: typeof ConfirmExternalIdentityLinkResponse;
            readonly kind: MethodKind.Unary;
        };
        /**
         * Cancels a pending provider identity flow. This public RPC requires a valid
         * pending-flow capability token.
         *
         * @generated from rpc chatto.auth.v1.ExternalIdentityAuthService.CancelExternalIdentityFlow
         */
        readonly cancelExternalIdentityFlow: {
            readonly name: "CancelExternalIdentityFlow";
            readonly I: typeof CancelExternalIdentityFlowRequest;
            readonly O: typeof CancelExternalIdentityFlowResponse;
            readonly kind: MethodKind.Unary;
        };
    };
};
//# sourceMappingURL=external_identity_auth_connect.d.ts.map