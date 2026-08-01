import type { BinaryReadOptions, FieldList, JsonReadOptions, JsonValue, PartialMessage, PlainMessage } from "@bufbuild/protobuf";
import { Message, proto3 } from "@bufbuild/protobuf";
import { PresenceStatus } from "./presence_pb.js";
import { CustomUserStatus } from "./user_status_pb.js";
/**
 * UserKind discriminates human accounts from synthetic, non-human identities
 * such as channel webhook authors (FDR-902).
 *
 * @generated from enum chatto.api.v1.UserKind
 */
export declare enum UserKind {
    /**
     * @generated from enum value: USER_KIND_UNSPECIFIED = 0;
     */
    UNSPECIFIED = 0,
    /**
     * @generated from enum value: USER_KIND_HUMAN = 1;
     */
    HUMAN = 1,
    /**
     * @generated from enum value: USER_KIND_WEBHOOK = 2;
     */
    WEBHOOK = 2
}
/**
 * Public user fields.
 *
 * @generated from message chatto.api.v1.User
 */
export declare class User extends Message<User> {
    /**
     * Stable user ID.
     *
     * @generated from field: string id = 1;
     */
    id: string;
    /**
     * Login name.
     *
     * @generated from field: string login = 2;
     */
    login: string;
    /**
     * Display name, when set.
     *
     * @generated from field: string display_name = 3;
     */
    displayName: string;
    /**
     * True when the user account has been deleted.
     *
     * @generated from field: bool deleted = 4;
     */
    deleted: boolean;
    /**
     * Avatar image URL, when available.
     *
     * @generated from field: optional string avatar_url = 5;
     */
    avatarUrl?: string;
    /**
     * Current live presence status.
     *
     * @generated from field: chatto.api.v1.PresenceStatus presence_status = 6;
     */
    presenceStatus: PresenceStatus;
    /**
     * Custom profile status, when set.
     *
     * @generated from field: chatto.api.v1.CustomUserStatus custom_status = 7;
     */
    customStatus?: CustomUserStatus;
    /**
     * Account kind. When automated (e.g. a channel webhook identity), clients
     * may render an "automated" marker. Empty/unspecified means a human account.
     *
     * @generated from field: chatto.api.v1.UserKind kind = 8;
     */
    kind: UserKind;
    /**
     * Effective 24-bit RGB colour from the highest positioned assigned role
     * that has a colour. Absent when the client should use its theme default.
     *
     * @generated from field: optional uint32 role_color = 9;
     */
    roleColor?: number;
    constructor(data?: PartialMessage<User>);
    static readonly runtime: typeof proto3;
    static readonly typeName = "chatto.api.v1.User";
    static readonly fields: FieldList;
    static fromBinary(bytes: Uint8Array, options?: Partial<BinaryReadOptions>): User;
    static fromJson(jsonValue: JsonValue, options?: Partial<JsonReadOptions>): User;
    static fromJsonString(jsonString: string, options?: Partial<JsonReadOptions>): User;
    static equals(a: User | PlainMessage<User> | undefined, b: User | PlainMessage<User> | undefined): boolean;
}
//# sourceMappingURL=users_pb.d.ts.map