import { ListSoundsRequest, ListSoundsResponse } from "./soundboard_pb.js";
import { MethodKind } from "@bufbuild/protobuf";
/**
 * SoundboardService exposes the read side of the server soundboard catalog. It
 * is available to any authenticated user to render the soundboard panel in the
 * voice call UI. Management (create/delete) lives in the administrative
 * chatto.admin.v1.AdminSoundboardService.
 *
 * @generated from service chatto.api.v1.SoundboardService
 */
export declare const SoundboardService: {
    readonly typeName: "chatto.api.v1.SoundboardService";
    readonly methods: {
        /**
         * Lists all soundboard sounds defined on the server. Available to any
         * authenticated user.
         *
         * @generated from rpc chatto.api.v1.SoundboardService.ListSounds
         */
        readonly listSounds: {
            readonly name: "ListSounds";
            readonly I: typeof ListSoundsRequest;
            readonly O: typeof ListSoundsResponse;
            readonly kind: MethodKind.Unary;
        };
    };
};
//# sourceMappingURL=soundboard_connect.d.ts.map