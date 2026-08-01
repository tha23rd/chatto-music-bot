import { CreateSoundRequest, CreateSoundResponse, DeleteSoundRequest, DeleteSoundResponse, ListSoundsRequest, ListSoundsResponse } from "./soundboard_pb.js";
import { MethodKind } from "@bufbuild/protobuf";
/**
 * AdminSoundboardService is the administrative surface for managing the server
 * soundboard catalog. Mutating RPCs require the `soundboard.manage` permission
 * or the broader `server.manage` permission; both are held by the owner and
 * admin roles by default, and `soundboard.manage` can be granted on its own to
 * a narrower role.
 *
 * @generated from service chatto.admin.v1.AdminSoundboardService
 */
export declare const AdminSoundboardService: {
    readonly typeName: "chatto.admin.v1.AdminSoundboardService";
    readonly methods: {
        /**
         * Creates a sound from an uploaded audio clip. Requires `soundboard.manage`
         * or `server.manage`.
         *
         * @generated from rpc chatto.admin.v1.AdminSoundboardService.CreateSound
         */
        readonly createSound: {
            readonly name: "CreateSound";
            readonly I: typeof CreateSoundRequest;
            readonly O: typeof CreateSoundResponse;
            readonly kind: MethodKind.Unary;
        };
        /**
         * Deletes a sound by ID. Requires `soundboard.manage` or `server.manage`.
         *
         * @generated from rpc chatto.admin.v1.AdminSoundboardService.DeleteSound
         */
        readonly deleteSound: {
            readonly name: "DeleteSound";
            readonly I: typeof DeleteSoundRequest;
            readonly O: typeof DeleteSoundResponse;
            readonly kind: MethodKind.Unary;
        };
        /**
         * Lists all sounds for management. Requires `soundboard.manage` or
         * `server.manage`.
         *
         * @generated from rpc chatto.admin.v1.AdminSoundboardService.ListSounds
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