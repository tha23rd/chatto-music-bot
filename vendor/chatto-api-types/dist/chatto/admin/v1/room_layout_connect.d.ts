import { CreateRoomGroupRequest, CreateRoomGroupResponse, CreateSidebarLinkRequest, CreateSidebarLinkResponse, DeleteRoomGroupRequest, DeleteRoomGroupResponse, DeleteSidebarLinkRequest, DeleteSidebarLinkResponse, GetRoomGroupRequest, GetRoomGroupResponse, GetRoomRequest, GetRoomResponse, ListRoomGroupsRequest, ListRoomGroupsResponse, MoveRoomToGroupRequest, MoveRoomToGroupResponse, MoveSidebarLinkToGroupRequest, MoveSidebarLinkToGroupResponse, ReorderRoomGroupsRequest, ReorderRoomGroupsResponse, ReorderSidebarItemsInGroupRequest, ReorderSidebarItemsInGroupResponse, UpdateRoomGroupRequest, UpdateRoomGroupResponse, UpdateSidebarLinkRequest, UpdateSidebarLinkResponse } from "./room_layout_pb.js";
import { MethodKind } from "@bufbuild/protobuf";
/**
 * Reads and mutates the server-admin room layout.
 *
 * @generated from service chatto.admin.v1.AdminRoomLayoutService
 */
export declare const AdminRoomLayoutService: {
    readonly typeName: "chatto.admin.v1.AdminRoomLayoutService";
    readonly methods: {
        /**
         * Gets management-authorized channel room metadata. Requires role.manage or
         * effective room.manage for the room.
         *
         * @generated from rpc chatto.admin.v1.AdminRoomLayoutService.GetRoom
         */
        readonly getRoom: {
            readonly name: "GetRoom";
            readonly I: typeof GetRoomRequest;
            readonly O: typeof GetRoomResponse;
            readonly kind: MethodKind.Unary;
        };
        /**
         * Gets management-authorized room group metadata. Requires role.manage or
         * effective room.manage for the group.
         *
         * @generated from rpc chatto.admin.v1.AdminRoomLayoutService.GetRoomGroup
         */
        readonly getRoomGroup: {
            readonly name: "GetRoomGroup";
            readonly I: typeof GetRoomGroupRequest;
            readonly O: typeof GetRoomGroupResponse;
            readonly kind: MethodKind.Unary;
        };
        /**
         * Lists the editable room group layout. Requires server-scope room.manage
         * and includes archived rooms for administrative actions such as unarchiving.
         *
         * @generated from rpc chatto.admin.v1.AdminRoomLayoutService.ListRoomGroups
         */
        readonly listRoomGroups: {
            readonly name: "ListRoomGroups";
            readonly I: typeof ListRoomGroupsRequest;
            readonly O: typeof ListRoomGroupsResponse;
            readonly kind: MethodKind.Unary;
        };
        /**
         * Creates a room group. Requires server-scope room.manage.
         *
         * @generated from rpc chatto.admin.v1.AdminRoomLayoutService.CreateRoomGroup
         */
        readonly createRoomGroup: {
            readonly name: "CreateRoomGroup";
            readonly I: typeof CreateRoomGroupRequest;
            readonly O: typeof CreateRoomGroupResponse;
            readonly kind: MethodKind.Unary;
        };
        /**
         * Updates a room group's metadata. Requires effective room.manage for the group.
         *
         * @generated from rpc chatto.admin.v1.AdminRoomLayoutService.UpdateRoomGroup
         */
        readonly updateRoomGroup: {
            readonly name: "UpdateRoomGroup";
            readonly I: typeof UpdateRoomGroupRequest;
            readonly O: typeof UpdateRoomGroupResponse;
            readonly kind: MethodKind.Unary;
        };
        /**
         * Deletes an empty room group. Requires effective room.manage for the group.
         *
         * @generated from rpc chatto.admin.v1.AdminRoomLayoutService.DeleteRoomGroup
         */
        readonly deleteRoomGroup: {
            readonly name: "DeleteRoomGroup";
            readonly I: typeof DeleteRoomGroupRequest;
            readonly O: typeof DeleteRoomGroupResponse;
            readonly kind: MethodKind.Unary;
        };
        /**
         * Replaces the global room group order. Requires server-scope room.manage.
         *
         * @generated from rpc chatto.admin.v1.AdminRoomLayoutService.ReorderRoomGroups
         */
        readonly reorderRoomGroups: {
            readonly name: "ReorderRoomGroups";
            readonly I: typeof ReorderRoomGroupsRequest;
            readonly O: typeof ReorderRoomGroupsResponse;
            readonly kind: MethodKind.Unary;
        };
        /**
         * Moves a channel room to another room group. Requires room.manage in both
         * source and destination groups.
         *
         * @generated from rpc chatto.admin.v1.AdminRoomLayoutService.MoveRoomToGroup
         */
        readonly moveRoomToGroup: {
            readonly name: "MoveRoomToGroup";
            readonly I: typeof MoveRoomToGroupRequest;
            readonly O: typeof MoveRoomToGroupResponse;
            readonly kind: MethodKind.Unary;
        };
        /**
         * Replaces the mixed room/link sidebar order in one group. Requires
         * room.manage in that group.
         *
         * @generated from rpc chatto.admin.v1.AdminRoomLayoutService.ReorderSidebarItemsInGroup
         */
        readonly reorderSidebarItemsInGroup: {
            readonly name: "ReorderSidebarItemsInGroup";
            readonly I: typeof ReorderSidebarItemsInGroupRequest;
            readonly O: typeof ReorderSidebarItemsInGroupResponse;
            readonly kind: MethodKind.Unary;
        };
        /**
         * Creates a sidebar link. Requires room.manage in the destination group.
         *
         * @generated from rpc chatto.admin.v1.AdminRoomLayoutService.CreateSidebarLink
         */
        readonly createSidebarLink: {
            readonly name: "CreateSidebarLink";
            readonly I: typeof CreateSidebarLinkRequest;
            readonly O: typeof CreateSidebarLinkResponse;
            readonly kind: MethodKind.Unary;
        };
        /**
         * Updates a sidebar link. Requires room.manage in the link's current group.
         *
         * @generated from rpc chatto.admin.v1.AdminRoomLayoutService.UpdateSidebarLink
         */
        readonly updateSidebarLink: {
            readonly name: "UpdateSidebarLink";
            readonly I: typeof UpdateSidebarLinkRequest;
            readonly O: typeof UpdateSidebarLinkResponse;
            readonly kind: MethodKind.Unary;
        };
        /**
         * Deletes a sidebar link. Requires room.manage in the link's current group.
         *
         * @generated from rpc chatto.admin.v1.AdminRoomLayoutService.DeleteSidebarLink
         */
        readonly deleteSidebarLink: {
            readonly name: "DeleteSidebarLink";
            readonly I: typeof DeleteSidebarLinkRequest;
            readonly O: typeof DeleteSidebarLinkResponse;
            readonly kind: MethodKind.Unary;
        };
        /**
         * Moves a sidebar link to another group. Requires room.manage in both source
         * and destination groups.
         *
         * @generated from rpc chatto.admin.v1.AdminRoomLayoutService.MoveSidebarLinkToGroup
         */
        readonly moveSidebarLinkToGroup: {
            readonly name: "MoveSidebarLinkToGroup";
            readonly I: typeof MoveSidebarLinkToGroupRequest;
            readonly O: typeof MoveSidebarLinkToGroupResponse;
            readonly kind: MethodKind.Unary;
        };
    };
};
//# sourceMappingURL=room_layout_connect.d.ts.map