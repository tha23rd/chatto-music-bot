import { DeleteServerBannerRequest, DeleteServerBannerResponse, DeleteServerLogoRequest, DeleteServerLogoResponse, GetServerConfigRequest, GetServerConfigResponse, GetServerSecurityConfigRequest, GetServerSecurityConfigResponse, UpdateBlockedUsernamesRequest, UpdateBlockedUsernamesResponse, UpdateServerConfigRequest, UpdateServerConfigResponse, UploadServerBannerRequest, UploadServerBannerResponse, UploadServerLogoRequest, UploadServerLogoResponse } from "./server_pb.js";
import { MethodKind } from "@bufbuild/protobuf";
/**
 * Provides server-administration commands for profile, branding, and security
 * settings.
 *
 * @generated from service chatto.admin.v1.AdminServerService
 */
export declare const AdminServerService: {
    readonly typeName: "chatto.admin.v1.AdminServerService";
    readonly methods: {
        /**
         * Gets runtime-editable server profile settings. This RPC requires
         * server.manage.
         *
         * @generated from rpc chatto.admin.v1.AdminServerService.GetServerConfig
         */
        readonly getServerConfig: {
            readonly name: "GetServerConfig";
            readonly I: typeof GetServerConfigRequest;
            readonly O: typeof GetServerConfigResponse;
            readonly kind: MethodKind.Unary;
        };
        /**
         * Updates runtime-editable server profile settings. This RPC requires
         * server.manage.
         *
         * @generated from rpc chatto.admin.v1.AdminServerService.UpdateServerConfig
         */
        readonly updateServerConfig: {
            readonly name: "UpdateServerConfig";
            readonly I: typeof UpdateServerConfigRequest;
            readonly O: typeof UpdateServerConfigResponse;
            readonly kind: MethodKind.Unary;
        };
        /**
         * Uploads and sets the public server logo. This RPC requires server.manage.
         *
         * @generated from rpc chatto.admin.v1.AdminServerService.UploadServerLogo
         */
        readonly uploadServerLogo: {
            readonly name: "UploadServerLogo";
            readonly I: typeof UploadServerLogoRequest;
            readonly O: typeof UploadServerLogoResponse;
            readonly kind: MethodKind.Unary;
        };
        /**
         * Clears the public server logo. This RPC requires server.manage.
         *
         * @generated from rpc chatto.admin.v1.AdminServerService.DeleteServerLogo
         */
        readonly deleteServerLogo: {
            readonly name: "DeleteServerLogo";
            readonly I: typeof DeleteServerLogoRequest;
            readonly O: typeof DeleteServerLogoResponse;
            readonly kind: MethodKind.Unary;
        };
        /**
         * Uploads and sets the public server banner. This RPC requires server.manage.
         *
         * @generated from rpc chatto.admin.v1.AdminServerService.UploadServerBanner
         */
        readonly uploadServerBanner: {
            readonly name: "UploadServerBanner";
            readonly I: typeof UploadServerBannerRequest;
            readonly O: typeof UploadServerBannerResponse;
            readonly kind: MethodKind.Unary;
        };
        /**
         * Clears the public server banner. This RPC requires server.manage.
         *
         * @generated from rpc chatto.admin.v1.AdminServerService.DeleteServerBanner
         */
        readonly deleteServerBanner: {
            readonly name: "DeleteServerBanner";
            readonly I: typeof DeleteServerBannerRequest;
            readonly O: typeof DeleteServerBannerResponse;
            readonly kind: MethodKind.Unary;
        };
        /**
         * Returns security-sensitive server configuration. This RPC requires
         * server.manage.
         *
         * @generated from rpc chatto.admin.v1.AdminServerService.GetServerSecurityConfig
         */
        readonly getServerSecurityConfig: {
            readonly name: "GetServerSecurityConfig";
            readonly I: typeof GetServerSecurityConfigRequest;
            readonly O: typeof GetServerSecurityConfigResponse;
            readonly kind: MethodKind.Unary;
        };
        /**
         * Updates the blocked-username list. This RPC requires server.manage.
         *
         * @generated from rpc chatto.admin.v1.AdminServerService.UpdateBlockedUsernames
         */
        readonly updateBlockedUsernames: {
            readonly name: "UpdateBlockedUsernames";
            readonly I: typeof UpdateBlockedUsernamesRequest;
            readonly O: typeof UpdateBlockedUsernamesResponse;
            readonly kind: MethodKind.Unary;
        };
    };
};
//# sourceMappingURL=server_connect.d.ts.map