import { CreateWebhookRequest, CreateWebhookResponse, DeleteWebhookRequest, DeleteWebhookResponse, ListWebhooksRequest, ListWebhooksResponse, RegenerateWebhookTokenRequest, RegenerateWebhookTokenResponse, UpdateWebhookRequest, UpdateWebhookResponse } from "./webhooks_pb.js";
import { MethodKind } from "@bufbuild/protobuf";
/**
 * AdminWebhookService manages channel webhooks. Every RPC requires the
 * `server.manage` permission, held by the owner and admin roles by default.
 *
 * @generated from service chatto.admin.v1.AdminWebhookService
 */
export declare const AdminWebhookService: {
    readonly typeName: "chatto.admin.v1.AdminWebhookService";
    readonly methods: {
        /**
         * Creates a webhook against a room and returns its one-time secret URL.
         * Requires `server.manage`.
         *
         * @generated from rpc chatto.admin.v1.AdminWebhookService.CreateWebhook
         */
        readonly createWebhook: {
            readonly name: "CreateWebhook";
            readonly I: typeof CreateWebhookRequest;
            readonly O: typeof CreateWebhookResponse;
            readonly kind: MethodKind.Unary;
        };
        /**
         * Updates a webhook's name, avatar, or disabled state. Requires
         * `server.manage`.
         *
         * @generated from rpc chatto.admin.v1.AdminWebhookService.UpdateWebhook
         */
        readonly updateWebhook: {
            readonly name: "UpdateWebhook";
            readonly I: typeof UpdateWebhookRequest;
            readonly O: typeof UpdateWebhookResponse;
            readonly kind: MethodKind.Unary;
        };
        /**
         * Deletes a webhook and disables its backing identity. Requires
         * `server.manage`.
         *
         * @generated from rpc chatto.admin.v1.AdminWebhookService.DeleteWebhook
         */
        readonly deleteWebhook: {
            readonly name: "DeleteWebhook";
            readonly I: typeof DeleteWebhookRequest;
            readonly O: typeof DeleteWebhookResponse;
            readonly kind: MethodKind.Unary;
        };
        /**
         * Lists webhooks, optionally filtered to one room. Requires `server.manage`.
         *
         * @generated from rpc chatto.admin.v1.AdminWebhookService.ListWebhooks
         */
        readonly listWebhooks: {
            readonly name: "ListWebhooks";
            readonly I: typeof ListWebhooksRequest;
            readonly O: typeof ListWebhooksResponse;
            readonly kind: MethodKind.Unary;
        };
        /**
         * Regenerates a webhook's secret token, invalidating the previous URL.
         * Requires `server.manage`.
         *
         * @generated from rpc chatto.admin.v1.AdminWebhookService.RegenerateWebhookToken
         */
        readonly regenerateWebhookToken: {
            readonly name: "RegenerateWebhookToken";
            readonly I: typeof RegenerateWebhookTokenRequest;
            readonly O: typeof RegenerateWebhookTokenResponse;
            readonly kind: MethodKind.Unary;
        };
    };
};
//# sourceMappingURL=webhooks_connect.d.ts.map