import type { BinaryReadOptions, FieldList, JsonReadOptions, JsonValue, PartialMessage, PlainMessage } from "@bufbuild/protobuf";
import { Message, proto3 } from "@bufbuild/protobuf";
import { Room } from "../../api/v1/rooms_pb.js";
import { SidebarLink } from "../../api/v1/room_directory_pb.js";
/**
 * Sidebar item kind used in reorder requests.
 *
 * @generated from enum chatto.admin.v1.AdminRoomLayoutItemKind
 */
export declare enum AdminRoomLayoutItemKind {
    /**
     * The item kind was not specified.
     *
     * @generated from enum value: ADMIN_ROOM_LAYOUT_ITEM_KIND_UNSPECIFIED = 0;
     */
    UNSPECIFIED = 0,
    /**
     * Channel room entry.
     *
     * @generated from enum value: ADMIN_ROOM_LAYOUT_ITEM_KIND_ROOM = 1;
     */
    ROOM = 1,
    /**
     * Sidebar link entry.
     *
     * @generated from enum value: ADMIN_ROOM_LAYOUT_ITEM_KIND_SIDEBAR_LINK = 2;
     */
    SIDEBAR_LINK = 2
}
/**
 * One ordered sidebar item in an admin room group layout.
 *
 * @generated from message chatto.admin.v1.AdminRoomLayoutItem
 */
export declare class AdminRoomLayoutItem extends Message<AdminRoomLayoutItem> {
    /**
     * @generated from oneof chatto.admin.v1.AdminRoomLayoutItem.item
     */
    item: {
        /**
         * Channel room entry.
         *
         * @generated from field: chatto.api.v1.Room room = 1;
         */
        value: Room;
        case: "room";
    } | {
        /**
         * Sidebar link entry.
         *
         * @generated from field: chatto.api.v1.SidebarLink sidebar_link = 2;
         */
        value: SidebarLink;
        case: "sidebarLink";
    } | {
        case: undefined;
        value?: undefined;
    };
    constructor(data?: PartialMessage<AdminRoomLayoutItem>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.AdminRoomLayoutItem";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): AdminRoomLayoutItem;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): AdminRoomLayoutItem;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): AdminRoomLayoutItem;
    static equals(a: AdminRoomLayoutItem | PlainMessage<AdminRoomLayoutItem> | undefined, b: AdminRoomLayoutItem | PlainMessage<AdminRoomLayoutItem> | undefined): boolean;
}
/**
 * Ordered room group returned after admin layout mutations.
 *
 * @generated from message chatto.admin.v1.AdminRoomLayoutGroup
 */
export declare class AdminRoomLayoutGroup extends Message<AdminRoomLayoutGroup> {
    /**
     * Stable room group ID.
     *
     * @generated from field: string id = 1;
     */
    id: string;
    /**
     * Display name.
     *
     * @generated from field: string name = 2;
     */
    name: string;
    /**
     * Public group description, when set.
     *
     * @generated from field: string description = 3;
     */
    description: string;
    /**
     * Mixed room/sidebar-link entries in sidebar order.
     *
     * @generated from field: repeated chatto.admin.v1.AdminRoomLayoutItem items = 5;
     */
    items: AdminRoomLayoutItem[];
    /**
     * Whether the viewer can create rooms in this group.
     *
     * @generated from field: bool can_create_room = 6;
     */
    canCreateRoom: boolean;
    constructor(data?: PartialMessage<AdminRoomLayoutGroup>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.AdminRoomLayoutGroup";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): AdminRoomLayoutGroup;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): AdminRoomLayoutGroup;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): AdminRoomLayoutGroup;
    static equals(a: AdminRoomLayoutGroup | PlainMessage<AdminRoomLayoutGroup> | undefined, b: AdminRoomLayoutGroup | PlainMessage<AdminRoomLayoutGroup> | undefined): boolean;
}
/**
 * Request for management-authorized channel room metadata.
 *
 * @generated from message chatto.admin.v1.GetRoomRequest
 */
export declare class GetRoomRequest extends Message<GetRoomRequest> {
    /**
     * Required channel room ID.
     *
     * @generated from field: string room_id = 1;
     */
    roomId: string;
    constructor(data?: PartialMessage<GetRoomRequest>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.GetRoomRequest";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): GetRoomRequest;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): GetRoomRequest;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): GetRoomRequest;
    static equals(a: GetRoomRequest | PlainMessage<GetRoomRequest> | undefined, b: GetRoomRequest | PlainMessage<GetRoomRequest> | undefined): boolean;
}
/**
 * Channel room metadata and the caller's management capabilities.
 *
 * @generated from message chatto.admin.v1.GetRoomResponse
 */
export declare class GetRoomResponse extends Message<GetRoomResponse> {
    /**
     * Requested channel room. This read does not require ordinary directory
     * visibility when the caller can configure the room's role permissions.
     *
     * @generated from field: chatto.api.v1.Room room = 1;
     */
    room?: Room;
    /**
     * Whether the caller can update the room's general settings.
     *
     * @generated from field: bool viewer_can_manage_room = 2;
     */
    viewerCanManageRoom: boolean;
    /**
     * Whether the caller can configure role permissions for the room.
     *
     * @generated from field: bool viewer_can_manage_permissions = 3;
     */
    viewerCanManagePermissions: boolean;
    constructor(data?: PartialMessage<GetRoomResponse>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.GetRoomResponse";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): GetRoomResponse;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): GetRoomResponse;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): GetRoomResponse;
    static equals(a: GetRoomResponse | PlainMessage<GetRoomResponse> | undefined, b: GetRoomResponse | PlainMessage<GetRoomResponse> | undefined): boolean;
}
/**
 * Request for management-authorized room group metadata.
 *
 * @generated from message chatto.admin.v1.GetRoomGroupRequest
 */
export declare class GetRoomGroupRequest extends Message<GetRoomGroupRequest> {
    /**
     * Required room group ID.
     *
     * @generated from field: string group_id = 1;
     */
    groupId: string;
    constructor(data?: PartialMessage<GetRoomGroupRequest>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.GetRoomGroupRequest";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): GetRoomGroupRequest;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): GetRoomGroupRequest;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): GetRoomGroupRequest;
    static equals(a: GetRoomGroupRequest | PlainMessage<GetRoomGroupRequest> | undefined, b: GetRoomGroupRequest | PlainMessage<GetRoomGroupRequest> | undefined): boolean;
}
/**
 * Room group metadata and the caller's management capabilities.
 *
 * @generated from message chatto.admin.v1.GetRoomGroupResponse
 */
export declare class GetRoomGroupResponse extends Message<GetRoomGroupResponse> {
    /**
     * Requested room group metadata. Ordered room and link entries are omitted so
     * role permission managers do not gain visibility into private room names.
     *
     * @generated from field: chatto.admin.v1.AdminRoomLayoutGroup group = 1;
     */
    group?: AdminRoomLayoutGroup;
    /**
     * Whether the caller can update the room group's general settings.
     *
     * @generated from field: bool viewer_can_manage_group = 2;
     */
    viewerCanManageGroup: boolean;
    /**
     * Whether the caller can configure role permissions for the room group.
     *
     * @generated from field: bool viewer_can_manage_permissions = 3;
     */
    viewerCanManagePermissions: boolean;
    constructor(data?: PartialMessage<GetRoomGroupResponse>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.GetRoomGroupResponse";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): GetRoomGroupResponse;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): GetRoomGroupResponse;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): GetRoomGroupResponse;
    static equals(a: GetRoomGroupResponse | PlainMessage<GetRoomGroupResponse> | undefined, b: GetRoomGroupResponse | PlainMessage<GetRoomGroupResponse> | undefined): boolean;
}
/**
 * Request for the server-admin room group layout.
 *
 * @generated from message chatto.admin.v1.ListRoomGroupsRequest
 */
export declare class ListRoomGroupsRequest extends Message<ListRoomGroupsRequest> {
    constructor(data?: PartialMessage<ListRoomGroupsRequest>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.ListRoomGroupsRequest";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): ListRoomGroupsRequest;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): ListRoomGroupsRequest;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): ListRoomGroupsRequest;
    static equals(a: ListRoomGroupsRequest | PlainMessage<ListRoomGroupsRequest> | undefined, b: ListRoomGroupsRequest | PlainMessage<ListRoomGroupsRequest> | undefined): boolean;
}
/**
 * Server-admin room group layout response.
 *
 * @generated from message chatto.admin.v1.ListRoomGroupsResponse
 */
export declare class ListRoomGroupsResponse extends Message<ListRoomGroupsResponse> {
    /**
     * Ordered room groups, including archived rooms the caller can manage.
     *
     * @generated from field: repeated chatto.admin.v1.AdminRoomLayoutGroup groups = 1;
     */
    groups: AdminRoomLayoutGroup[];
    constructor(data?: PartialMessage<ListRoomGroupsResponse>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.ListRoomGroupsResponse";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): ListRoomGroupsResponse;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): ListRoomGroupsResponse;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): ListRoomGroupsResponse;
    static equals(a: ListRoomGroupsResponse | PlainMessage<ListRoomGroupsResponse> | undefined, b: ListRoomGroupsResponse | PlainMessage<ListRoomGroupsResponse> | undefined): boolean;
}
/**
 * One item reference in a sidebar order replacement.
 *
 * @generated from message chatto.admin.v1.AdminRoomLayoutItemInput
 */
export declare class AdminRoomLayoutItemInput extends Message<AdminRoomLayoutItemInput> {
    /**
     * Item kind.
     *
     * @generated from field: chatto.admin.v1.AdminRoomLayoutItemKind kind = 1;
     */
    kind: AdminRoomLayoutItemKind;
    /**
     * Room ID when kind is ROOM, sidebar link ID when kind is SIDEBAR_LINK.
     *
     * @generated from field: string id = 2;
     */
    id: string;
    constructor(data?: PartialMessage<AdminRoomLayoutItemInput>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.AdminRoomLayoutItemInput";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): AdminRoomLayoutItemInput;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): AdminRoomLayoutItemInput;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): AdminRoomLayoutItemInput;
    static equals(a: AdminRoomLayoutItemInput | PlainMessage<AdminRoomLayoutItemInput> | undefined, b: AdminRoomLayoutItemInput | PlainMessage<AdminRoomLayoutItemInput> | undefined): boolean;
}
/**
 * Request to create a room group.
 *
 * @generated from message chatto.admin.v1.CreateRoomGroupRequest
 */
export declare class CreateRoomGroupRequest extends Message<CreateRoomGroupRequest> {
    /**
     * Required group display name.
     *
     * @generated from field: string name = 1;
     */
    name: string;
    /**
     * Optional public group description.
     *
     * @generated from field: string description = 2;
     */
    description: string;
    constructor(data?: PartialMessage<CreateRoomGroupRequest>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.CreateRoomGroupRequest";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): CreateRoomGroupRequest;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): CreateRoomGroupRequest;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): CreateRoomGroupRequest;
    static equals(a: CreateRoomGroupRequest | PlainMessage<CreateRoomGroupRequest> | undefined, b: CreateRoomGroupRequest | PlainMessage<CreateRoomGroupRequest> | undefined): boolean;
}
/**
 * Result of creating a room group.
 *
 * @generated from message chatto.admin.v1.CreateRoomGroupResponse
 */
export declare class CreateRoomGroupResponse extends Message<CreateRoomGroupResponse> {
    /**
     * Created room group.
     *
     * @generated from field: chatto.admin.v1.AdminRoomLayoutGroup group = 1;
     */
    group?: AdminRoomLayoutGroup;
    constructor(data?: PartialMessage<CreateRoomGroupResponse>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.CreateRoomGroupResponse";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): CreateRoomGroupResponse;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): CreateRoomGroupResponse;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): CreateRoomGroupResponse;
    static equals(a: CreateRoomGroupResponse | PlainMessage<CreateRoomGroupResponse> | undefined, b: CreateRoomGroupResponse | PlainMessage<CreateRoomGroupResponse> | undefined): boolean;
}
/**
 * Request to update a room group.
 *
 * @generated from message chatto.admin.v1.UpdateRoomGroupRequest
 */
export declare class UpdateRoomGroupRequest extends Message<UpdateRoomGroupRequest> {
    /**
     * Required room group ID.
     *
     * @generated from field: string group_id = 1;
     */
    groupId: string;
    /**
     * New group display name, when changing it.
     *
     * @generated from field: optional string name = 2;
     */
    name?: string;
    /**
     * New public group description, when changing it. Empty clears the
     * description.
     *
     * @generated from field: optional string description = 3;
     */
    description?: string;
    constructor(data?: PartialMessage<UpdateRoomGroupRequest>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.UpdateRoomGroupRequest";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): UpdateRoomGroupRequest;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): UpdateRoomGroupRequest;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): UpdateRoomGroupRequest;
    static equals(a: UpdateRoomGroupRequest | PlainMessage<UpdateRoomGroupRequest> | undefined, b: UpdateRoomGroupRequest | PlainMessage<UpdateRoomGroupRequest> | undefined): boolean;
}
/**
 * Result of updating a room group.
 *
 * @generated from message chatto.admin.v1.UpdateRoomGroupResponse
 */
export declare class UpdateRoomGroupResponse extends Message<UpdateRoomGroupResponse> {
    /**
     * Updated room group.
     *
     * @generated from field: chatto.admin.v1.AdminRoomLayoutGroup group = 1;
     */
    group?: AdminRoomLayoutGroup;
    constructor(data?: PartialMessage<UpdateRoomGroupResponse>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.UpdateRoomGroupResponse";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): UpdateRoomGroupResponse;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): UpdateRoomGroupResponse;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): UpdateRoomGroupResponse;
    static equals(a: UpdateRoomGroupResponse | PlainMessage<UpdateRoomGroupResponse> | undefined, b: UpdateRoomGroupResponse | PlainMessage<UpdateRoomGroupResponse> | undefined): boolean;
}
/**
 * Request to delete an empty room group.
 *
 * @generated from message chatto.admin.v1.DeleteRoomGroupRequest
 */
export declare class DeleteRoomGroupRequest extends Message<DeleteRoomGroupRequest> {
    /**
     * Required room group ID.
     *
     * @generated from field: string group_id = 1;
     */
    groupId: string;
    constructor(data?: PartialMessage<DeleteRoomGroupRequest>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.DeleteRoomGroupRequest";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): DeleteRoomGroupRequest;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): DeleteRoomGroupRequest;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): DeleteRoomGroupRequest;
    static equals(a: DeleteRoomGroupRequest | PlainMessage<DeleteRoomGroupRequest> | undefined, b: DeleteRoomGroupRequest | PlainMessage<DeleteRoomGroupRequest> | undefined): boolean;
}
/**
 * Result of deleting a room group.
 *
 * @generated from message chatto.admin.v1.DeleteRoomGroupResponse
 */
export declare class DeleteRoomGroupResponse extends Message<DeleteRoomGroupResponse> {
    /**
     * True when the room group was deleted.
     *
     * @generated from field: bool deleted = 1;
     */
    deleted: boolean;
    constructor(data?: PartialMessage<DeleteRoomGroupResponse>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.DeleteRoomGroupResponse";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): DeleteRoomGroupResponse;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): DeleteRoomGroupResponse;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): DeleteRoomGroupResponse;
    static equals(a: DeleteRoomGroupResponse | PlainMessage<DeleteRoomGroupResponse> | undefined, b: DeleteRoomGroupResponse | PlainMessage<DeleteRoomGroupResponse> | undefined): boolean;
}
/**
 * Request to replace the global room group order.
 *
 * @generated from message chatto.admin.v1.ReorderRoomGroupsRequest
 */
export declare class ReorderRoomGroupsRequest extends Message<ReorderRoomGroupsRequest> {
    /**
     * Ordered room group IDs. The list must include every existing group exactly
     * once.
     *
     * @generated from field: repeated string ordered_group_ids = 1;
     */
    orderedGroupIds: string[];
    constructor(data?: PartialMessage<ReorderRoomGroupsRequest>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.ReorderRoomGroupsRequest";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): ReorderRoomGroupsRequest;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): ReorderRoomGroupsRequest;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): ReorderRoomGroupsRequest;
    static equals(a: ReorderRoomGroupsRequest | PlainMessage<ReorderRoomGroupsRequest> | undefined, b: ReorderRoomGroupsRequest | PlainMessage<ReorderRoomGroupsRequest> | undefined): boolean;
}
/**
 * Result of replacing the global room group order.
 *
 * @generated from message chatto.admin.v1.ReorderRoomGroupsResponse
 */
export declare class ReorderRoomGroupsResponse extends Message<ReorderRoomGroupsResponse> {
    /**
     * Room groups in their new order.
     *
     * @generated from field: repeated chatto.admin.v1.AdminRoomLayoutGroup groups = 1;
     */
    groups: AdminRoomLayoutGroup[];
    constructor(data?: PartialMessage<ReorderRoomGroupsResponse>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.ReorderRoomGroupsResponse";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): ReorderRoomGroupsResponse;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): ReorderRoomGroupsResponse;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): ReorderRoomGroupsResponse;
    static equals(a: ReorderRoomGroupsResponse | PlainMessage<ReorderRoomGroupsResponse> | undefined, b: ReorderRoomGroupsResponse | PlainMessage<ReorderRoomGroupsResponse> | undefined): boolean;
}
/**
 * Request to move a channel room to another room group.
 *
 * @generated from message chatto.admin.v1.MoveRoomToGroupRequest
 */
export declare class MoveRoomToGroupRequest extends Message<MoveRoomToGroupRequest> {
    /**
     * Required channel room ID.
     *
     * @generated from field: string room_id = 1;
     */
    roomId: string;
    /**
     * Required destination room group ID.
     *
     * @generated from field: string group_id = 2;
     */
    groupId: string;
    constructor(data?: PartialMessage<MoveRoomToGroupRequest>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.MoveRoomToGroupRequest";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): MoveRoomToGroupRequest;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): MoveRoomToGroupRequest;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): MoveRoomToGroupRequest;
    static equals(a: MoveRoomToGroupRequest | PlainMessage<MoveRoomToGroupRequest> | undefined, b: MoveRoomToGroupRequest | PlainMessage<MoveRoomToGroupRequest> | undefined): boolean;
}
/**
 * Result of moving a channel room.
 *
 * @generated from message chatto.admin.v1.MoveRoomToGroupResponse
 */
export declare class MoveRoomToGroupResponse extends Message<MoveRoomToGroupResponse> {
    /**
     * Moved room after the operation.
     *
     * @generated from field: chatto.api.v1.Room room = 1;
     */
    room?: Room;
    constructor(data?: PartialMessage<MoveRoomToGroupResponse>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.MoveRoomToGroupResponse";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): MoveRoomToGroupResponse;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): MoveRoomToGroupResponse;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): MoveRoomToGroupResponse;
    static equals(a: MoveRoomToGroupResponse | PlainMessage<MoveRoomToGroupResponse> | undefined, b: MoveRoomToGroupResponse | PlainMessage<MoveRoomToGroupResponse> | undefined): boolean;
}
/**
 * Request to replace the mixed sidebar item order in one group.
 *
 * @generated from message chatto.admin.v1.ReorderSidebarItemsInGroupRequest
 */
export declare class ReorderSidebarItemsInGroupRequest extends Message<ReorderSidebarItemsInGroupRequest> {
    /**
     * Required room group ID.
     *
     * @generated from field: string group_id = 1;
     */
    groupId: string;
    /**
     * Ordered room/sidebar-link item references.
     *
     * @generated from field: repeated chatto.admin.v1.AdminRoomLayoutItemInput items = 2;
     */
    items: AdminRoomLayoutItemInput[];
    constructor(data?: PartialMessage<ReorderSidebarItemsInGroupRequest>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.ReorderSidebarItemsInGroupRequest";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): ReorderSidebarItemsInGroupRequest;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): ReorderSidebarItemsInGroupRequest;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): ReorderSidebarItemsInGroupRequest;
    static equals(a: ReorderSidebarItemsInGroupRequest | PlainMessage<ReorderSidebarItemsInGroupRequest> | undefined, b: ReorderSidebarItemsInGroupRequest | PlainMessage<ReorderSidebarItemsInGroupRequest> | undefined): boolean;
}
/**
 * Result of replacing the mixed sidebar item order.
 *
 * @generated from message chatto.admin.v1.ReorderSidebarItemsInGroupResponse
 */
export declare class ReorderSidebarItemsInGroupResponse extends Message<ReorderSidebarItemsInGroupResponse> {
    /**
     * Updated room group.
     *
     * @generated from field: chatto.admin.v1.AdminRoomLayoutGroup group = 1;
     */
    group?: AdminRoomLayoutGroup;
    constructor(data?: PartialMessage<ReorderSidebarItemsInGroupResponse>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.ReorderSidebarItemsInGroupResponse";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): ReorderSidebarItemsInGroupResponse;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): ReorderSidebarItemsInGroupResponse;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): ReorderSidebarItemsInGroupResponse;
    static equals(a: ReorderSidebarItemsInGroupResponse | PlainMessage<ReorderSidebarItemsInGroupResponse> | undefined, b: ReorderSidebarItemsInGroupResponse | PlainMessage<ReorderSidebarItemsInGroupResponse> | undefined): boolean;
}
/**
 * Request to create a sidebar link in one room group.
 *
 * @generated from message chatto.admin.v1.CreateSidebarLinkRequest
 */
export declare class CreateSidebarLinkRequest extends Message<CreateSidebarLinkRequest> {
    /**
     * Required destination room group ID.
     *
     * @generated from field: string group_id = 1;
     */
    groupId: string;
    /**
     * Required display label.
     *
     * @generated from field: string label = 2;
     */
    label: string;
    /**
     * Required absolute http(s) URL or server-local path.
     *
     * @generated from field: string url = 3;
     */
    url: string;
    constructor(data?: PartialMessage<CreateSidebarLinkRequest>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.CreateSidebarLinkRequest";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): CreateSidebarLinkRequest;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): CreateSidebarLinkRequest;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): CreateSidebarLinkRequest;
    static equals(a: CreateSidebarLinkRequest | PlainMessage<CreateSidebarLinkRequest> | undefined, b: CreateSidebarLinkRequest | PlainMessage<CreateSidebarLinkRequest> | undefined): boolean;
}
/**
 * Result of creating a sidebar link.
 *
 * @generated from message chatto.admin.v1.CreateSidebarLinkResponse
 */
export declare class CreateSidebarLinkResponse extends Message<CreateSidebarLinkResponse> {
    /**
     * Created sidebar link.
     *
     * @generated from field: chatto.api.v1.SidebarLink sidebar_link = 1;
     */
    sidebarLink?: SidebarLink;
    constructor(data?: PartialMessage<CreateSidebarLinkResponse>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.CreateSidebarLinkResponse";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): CreateSidebarLinkResponse;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): CreateSidebarLinkResponse;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): CreateSidebarLinkResponse;
    static equals(a: CreateSidebarLinkResponse | PlainMessage<CreateSidebarLinkResponse> | undefined, b: CreateSidebarLinkResponse | PlainMessage<CreateSidebarLinkResponse> | undefined): boolean;
}
/**
 * Request to update a sidebar link.
 *
 * @generated from message chatto.admin.v1.UpdateSidebarLinkRequest
 */
export declare class UpdateSidebarLinkRequest extends Message<UpdateSidebarLinkRequest> {
    /**
     * Required sidebar link ID.
     *
     * @generated from field: string link_id = 1;
     */
    linkId: string;
    /**
     * New display label, when changing it.
     *
     * @generated from field: optional string label = 2;
     */
    label?: string;
    /**
     * New absolute http(s) URL or server-local path, when changing it.
     *
     * @generated from field: optional string url = 3;
     */
    url?: string;
    constructor(data?: PartialMessage<UpdateSidebarLinkRequest>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.UpdateSidebarLinkRequest";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): UpdateSidebarLinkRequest;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): UpdateSidebarLinkRequest;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): UpdateSidebarLinkRequest;
    static equals(a: UpdateSidebarLinkRequest | PlainMessage<UpdateSidebarLinkRequest> | undefined, b: UpdateSidebarLinkRequest | PlainMessage<UpdateSidebarLinkRequest> | undefined): boolean;
}
/**
 * Result of updating a sidebar link.
 *
 * @generated from message chatto.admin.v1.UpdateSidebarLinkResponse
 */
export declare class UpdateSidebarLinkResponse extends Message<UpdateSidebarLinkResponse> {
    /**
     * Updated sidebar link.
     *
     * @generated from field: chatto.api.v1.SidebarLink sidebar_link = 1;
     */
    sidebarLink?: SidebarLink;
    constructor(data?: PartialMessage<UpdateSidebarLinkResponse>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.UpdateSidebarLinkResponse";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): UpdateSidebarLinkResponse;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): UpdateSidebarLinkResponse;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): UpdateSidebarLinkResponse;
    static equals(a: UpdateSidebarLinkResponse | PlainMessage<UpdateSidebarLinkResponse> | undefined, b: UpdateSidebarLinkResponse | PlainMessage<UpdateSidebarLinkResponse> | undefined): boolean;
}
/**
 * Request to delete a sidebar link.
 *
 * @generated from message chatto.admin.v1.DeleteSidebarLinkRequest
 */
export declare class DeleteSidebarLinkRequest extends Message<DeleteSidebarLinkRequest> {
    /**
     * Required sidebar link ID.
     *
     * @generated from field: string link_id = 1;
     */
    linkId: string;
    constructor(data?: PartialMessage<DeleteSidebarLinkRequest>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.DeleteSidebarLinkRequest";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): DeleteSidebarLinkRequest;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): DeleteSidebarLinkRequest;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): DeleteSidebarLinkRequest;
    static equals(a: DeleteSidebarLinkRequest | PlainMessage<DeleteSidebarLinkRequest> | undefined, b: DeleteSidebarLinkRequest | PlainMessage<DeleteSidebarLinkRequest> | undefined): boolean;
}
/**
 * Result of deleting a sidebar link.
 *
 * @generated from message chatto.admin.v1.DeleteSidebarLinkResponse
 */
export declare class DeleteSidebarLinkResponse extends Message<DeleteSidebarLinkResponse> {
    /**
     * True when the sidebar link was deleted.
     *
     * @generated from field: bool deleted = 1;
     */
    deleted: boolean;
    constructor(data?: PartialMessage<DeleteSidebarLinkResponse>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.DeleteSidebarLinkResponse";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): DeleteSidebarLinkResponse;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): DeleteSidebarLinkResponse;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): DeleteSidebarLinkResponse;
    static equals(a: DeleteSidebarLinkResponse | PlainMessage<DeleteSidebarLinkResponse> | undefined, b: DeleteSidebarLinkResponse | PlainMessage<DeleteSidebarLinkResponse> | undefined): boolean;
}
/**
 * Request to move a sidebar link to another room group.
 *
 * @generated from message chatto.admin.v1.MoveSidebarLinkToGroupRequest
 */
export declare class MoveSidebarLinkToGroupRequest extends Message<MoveSidebarLinkToGroupRequest> {
    /**
     * Required sidebar link ID.
     *
     * @generated from field: string link_id = 1;
     */
    linkId: string;
    /**
     * Required destination room group ID.
     *
     * @generated from field: string group_id = 2;
     */
    groupId: string;
    constructor(data?: PartialMessage<MoveSidebarLinkToGroupRequest>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.MoveSidebarLinkToGroupRequest";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): MoveSidebarLinkToGroupRequest;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): MoveSidebarLinkToGroupRequest;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): MoveSidebarLinkToGroupRequest;
    static equals(a: MoveSidebarLinkToGroupRequest | PlainMessage<MoveSidebarLinkToGroupRequest> | undefined, b: MoveSidebarLinkToGroupRequest | PlainMessage<MoveSidebarLinkToGroupRequest> | undefined): boolean;
}
/**
 * Result of moving a sidebar link.
 *
 * @generated from message chatto.admin.v1.MoveSidebarLinkToGroupResponse
 */
export declare class MoveSidebarLinkToGroupResponse extends Message<MoveSidebarLinkToGroupResponse> {
    /**
     * Moved sidebar link.
     *
     * @generated from field: chatto.api.v1.SidebarLink sidebar_link = 1;
     */
    sidebarLink?: SidebarLink;
    constructor(data?: PartialMessage<MoveSidebarLinkToGroupResponse>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.admin.v1.MoveSidebarLinkToGroupResponse";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): MoveSidebarLinkToGroupResponse;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): MoveSidebarLinkToGroupResponse;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): MoveSidebarLinkToGroupResponse;
    static equals(a: MoveSidebarLinkToGroupResponse | PlainMessage<MoveSidebarLinkToGroupResponse> | undefined, b: MoveSidebarLinkToGroupResponse | PlainMessage<MoveSidebarLinkToGroupResponse> | undefined): boolean;
}
//# sourceMappingURL=room_layout_pb.d.ts.map