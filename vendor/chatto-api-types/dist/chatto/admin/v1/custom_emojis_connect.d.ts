import { CreateCustomEmojiRequest, CreateCustomEmojiResponse, DeleteCustomEmojiRequest, DeleteCustomEmojiResponse, ListCustomEmojisRequest, ListCustomEmojisResponse } from "./custom_emojis_pb.js";
import { MethodKind } from "@bufbuild/protobuf";
/**
 * AdminCustomEmojiService is the administrative surface for managing the server
 * custom emoji catalog. Mutating RPCs require the `emoji.manage` permission or
 * the broader `server.manage` permission; both are held by the owner and admin
 * roles by default, and `emoji.manage` can be granted on its own to a narrower
 * role.
 *
 * @generated from service chatto.admin.v1.AdminCustomEmojiService
 */
export declare const AdminCustomEmojiService: {
    readonly typeName: "chatto.admin.v1.AdminCustomEmojiService";
    readonly methods: {
        /**
         * Creates a custom emoji from an uploaded image. Requires `emoji.manage` or
         * `server.manage`.
         *
         * @generated from rpc chatto.admin.v1.AdminCustomEmojiService.CreateCustomEmoji
         */
        readonly createCustomEmoji: {
            readonly name: "CreateCustomEmoji";
            readonly I: typeof CreateCustomEmojiRequest;
            readonly O: typeof CreateCustomEmojiResponse;
            readonly kind: MethodKind.Unary;
        };
        /**
         * Deletes a custom emoji by ID. Requires `emoji.manage` or `server.manage`.
         *
         * @generated from rpc chatto.admin.v1.AdminCustomEmojiService.DeleteCustomEmoji
         */
        readonly deleteCustomEmoji: {
            readonly name: "DeleteCustomEmoji";
            readonly I: typeof DeleteCustomEmojiRequest;
            readonly O: typeof DeleteCustomEmojiResponse;
            readonly kind: MethodKind.Unary;
        };
        /**
         * Lists all custom emojis for management. Requires `emoji.manage` or
         * `server.manage`.
         *
         * @generated from rpc chatto.admin.v1.AdminCustomEmojiService.ListCustomEmojis
         */
        readonly listCustomEmojis: {
            readonly name: "ListCustomEmojis";
            readonly I: typeof ListCustomEmojisRequest;
            readonly O: typeof ListCustomEmojisResponse;
            readonly kind: MethodKind.Unary;
        };
    };
};
//# sourceMappingURL=custom_emojis_connect.d.ts.map