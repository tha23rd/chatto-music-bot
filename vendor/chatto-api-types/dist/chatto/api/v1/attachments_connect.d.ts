import { BatchGetAssetsRequest, BatchGetAssetsResponse, GetAssetRequest, GetAssetResponse } from "./attachments_pb.js";
import { MethodKind } from "@bufbuild/protobuf";
/**
 * Reads room-scoped asset metadata and freshly signed asset URLs.
 *
 * @generated from service chatto.api.v1.AssetService
 */
export declare const AssetService: {
    readonly typeName: "chatto.api.v1.AssetService";
    readonly methods: {
        /**
         * Reads one asset. Authentication and room membership are required. Returns
         * NOT_FOUND when the asset is missing, deleted, or owned by a different room.
         *
         * @generated from rpc chatto.api.v1.AssetService.GetAsset
         */
        readonly getAsset: {
            readonly name: "GetAsset";
            readonly I: typeof GetAssetRequest;
            readonly O: typeof GetAssetResponse;
            readonly kind: MethodKind.Unary;
        };
        /**
         * Reads many assets in one room. Authentication and room membership are
         * required. Missing, deleted, and wrong-room asset IDs are omitted. Results
         * preserve first-seen request order and repeated asset IDs are de-duplicated.
         *
         * @generated from rpc chatto.api.v1.AssetService.BatchGetAssets
         */
        readonly batchGetAssets: {
            readonly name: "BatchGetAssets";
            readonly I: typeof BatchGetAssetsRequest;
            readonly O: typeof BatchGetAssetsResponse;
            readonly kind: MethodKind.Unary;
        };
    };
};
//# sourceMappingURL=attachments_connect.d.ts.map