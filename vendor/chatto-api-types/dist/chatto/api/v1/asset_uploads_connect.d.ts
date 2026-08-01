import { CancelUploadRequest, CancelUploadResponse, CompleteUploadRequest, CompleteUploadResponse, CreateUploadRequest, CreateUploadResponse, GetUploadRequest, GetUploadResponse, UploadChunkRequest, UploadChunkResponse } from "./asset_uploads_pb.js";
import { MethodKind } from "@bufbuild/protobuf";
/**
 * Creates room-scoped attachment assets through chunked ConnectRPC uploads.
 *
 * @generated from service chatto.api.v1.AssetUploadService
 */
export declare const AssetUploadService: {
    readonly typeName: "chatto.api.v1.AssetUploadService";
    readonly methods: {
        /**
         * Starts a room-scoped attachment upload for the authenticated user.
         *
         * @generated from rpc chatto.api.v1.AssetUploadService.CreateUpload
         */
        readonly createUpload: {
            readonly name: "CreateUpload";
            readonly I: typeof CreateUploadRequest;
            readonly O: typeof CreateUploadResponse;
            readonly kind: MethodKind.Unary;
        };
        /**
         * Appends one chunk at the upload's current committed offset.
         *
         * @generated from rpc chatto.api.v1.AssetUploadService.UploadChunk
         */
        readonly uploadChunk: {
            readonly name: "UploadChunk";
            readonly I: typeof UploadChunkRequest;
            readonly O: typeof UploadChunkResponse;
            readonly kind: MethodKind.Unary;
        };
        /**
         * Reads current upload state for retry or resume.
         *
         * @generated from rpc chatto.api.v1.AssetUploadService.GetUpload
         */
        readonly getUpload: {
            readonly name: "GetUpload";
            readonly I: typeof GetUploadRequest;
            readonly O: typeof GetUploadResponse;
            readonly kind: MethodKind.Unary;
        };
        /**
         * Verifies the completed upload and creates the attachment asset.
         *
         * @generated from rpc chatto.api.v1.AssetUploadService.CompleteUpload
         */
        readonly completeUpload: {
            readonly name: "CompleteUpload";
            readonly I: typeof CompleteUploadRequest;
            readonly O: typeof CompleteUploadResponse;
            readonly kind: MethodKind.Unary;
        };
        /**
         * Cancels an incomplete upload and releases temporary storage.
         *
         * @generated from rpc chatto.api.v1.AssetUploadService.CancelUpload
         */
        readonly cancelUpload: {
            readonly name: "CancelUpload";
            readonly I: typeof CancelUploadRequest;
            readonly O: typeof CancelUploadResponse;
            readonly kind: MethodKind.Unary;
        };
    };
};
//# sourceMappingURL=asset_uploads_connect.d.ts.map