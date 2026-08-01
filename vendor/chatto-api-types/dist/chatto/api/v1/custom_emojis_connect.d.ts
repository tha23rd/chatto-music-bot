import { ListCustomEmojisRequest, ListCustomEmojisResponse } from "./custom_emojis_pb.js";
import { MethodKind } from "@bufbuild/protobuf";
/**
 * CustomEmojiService exposes the read side of the server custom emoji catalog.
 * It is available to any authenticated user for the emoji picker and for
 * resolving custom reaction shortcodes to images. Management (create/delete)
 * lives in the administrative chatto.admin.v1.CustomEmojiService.
 *
 * @generated from service chatto.api.v1.CustomEmojiService
 */
export declare const CustomEmojiService: {
    readonly typeName: "chatto.api.v1.CustomEmojiService";
    readonly methods: {
        /**
         * Lists all custom emojis defined on the server. Available to any
         * authenticated user.
         *
         * @generated from rpc chatto.api.v1.CustomEmojiService.ListCustomEmojis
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