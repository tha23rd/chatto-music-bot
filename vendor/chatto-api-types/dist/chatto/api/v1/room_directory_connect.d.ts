import { BatchGetRoomGroupsRequest, BatchGetRoomGroupsResponse, BatchGetRoomsRequest, BatchGetRoomsResponse, GetRoomGroupRequest, GetRoomGroupResponse, GetRoomRequest, GetRoomResponse, ListRoomGroupsRequest, ListRoomGroupsResponse, ListRoomsRequest, ListRoomsResponse } from "./room_directory_pb.js";
import { MethodKind } from "@bufbuild/protobuf";
/**
 * Reads room directory data.
 *
 * @generated from service chatto.api.v1.RoomDirectoryService
 */
export declare const RoomDirectoryService: {
    readonly typeName: "chatto.api.v1.RoomDirectoryService";
    readonly methods: {
        /**
         * Lists rooms visible to the current user. Channel rooms are non-archived
         * rooms visible through membership or room.list. DM rooms are membership-only
         * and empty DM conversations are omitted. Results are returned as a finite
         * navigation snapshot.
         *
         * @generated from rpc chatto.api.v1.RoomDirectoryService.ListRooms
         */
        readonly listRooms: {
            readonly name: "ListRooms";
            readonly I: typeof ListRoomsRequest;
            readonly O: typeof ListRoomsResponse;
            readonly kind: MethodKind.Unary;
        };
        /**
         * Lists ordered channel room groups and sidebar items visible to the current
         * user as a finite navigation snapshot. Hidden room entries are omitted.
         * Archived room entries are omitted.
         *
         * @generated from rpc chatto.api.v1.RoomDirectoryService.ListRoomGroups
         */
        readonly listRoomGroups: {
            readonly name: "ListRoomGroups";
            readonly I: typeof ListRoomGroupsRequest;
            readonly O: typeof ListRoomGroupsResponse;
            readonly kind: MethodKind.Unary;
        };
        /**
         * Returns one ordered room group by ID. Hidden room entries are omitted.
         * Archived room entries are omitted.
         * Returns NOT_FOUND when the room group does not exist.
         *
         * @generated from rpc chatto.api.v1.RoomDirectoryService.GetRoomGroup
         */
        readonly getRoomGroup: {
            readonly name: "GetRoomGroup";
            readonly I: typeof GetRoomGroupRequest;
            readonly O: typeof GetRoomGroupResponse;
            readonly kind: MethodKind.Unary;
        };
        /**
         * Returns ordered room groups for a set of stable group IDs. Hidden room
         * entries are omitted. Archived room entries are omitted. Unknown groups are
         * omitted. Results preserve first-seen request order and repeated IDs are
         * de-duplicated.
         *
         * @generated from rpc chatto.api.v1.RoomDirectoryService.BatchGetRoomGroups
         */
        readonly batchGetRoomGroups: {
            readonly name: "BatchGetRoomGroups";
            readonly I: typeof BatchGetRoomGroupsRequest;
            readonly O: typeof BatchGetRoomGroupsResponse;
            readonly kind: MethodKind.Unary;
        };
        /**
         * Returns one visible room by ID. DM rooms require membership. Returns
         * NOT_FOUND when the room does not exist and PERMISSION_DENIED when the room
         * exists but is hidden from the caller.
         *
         * @generated from rpc chatto.api.v1.RoomDirectoryService.GetRoom
         */
        readonly getRoom: {
            readonly name: "GetRoom";
            readonly I: typeof GetRoomRequest;
            readonly O: typeof GetRoomResponse;
            readonly kind: MethodKind.Unary;
        };
        /**
         * Returns visible rooms for a set of stable room IDs. This is a direct
         * hydration API, so visible archived rooms may be returned. Unknown rooms and
         * rooms hidden from the caller are omitted. Results preserve first-seen
         * request order and repeated IDs are de-duplicated.
         *
         * @generated from rpc chatto.api.v1.RoomDirectoryService.BatchGetRooms
         */
        readonly batchGetRooms: {
            readonly name: "BatchGetRooms";
            readonly I: typeof BatchGetRoomsRequest;
            readonly O: typeof BatchGetRoomsResponse;
            readonly kind: MethodKind.Unary;
        };
    };
};
//# sourceMappingURL=room_directory_connect.d.ts.map