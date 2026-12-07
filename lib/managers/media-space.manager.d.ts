import { CancelVideoUploadRequest, CancelVideoUploadResponse, CompleteVideoUploadRequest, CompleteVideoUploadResponse, GetVideoUploadResultRequest, GetVideoUploadResultResponse, InitVideoUploadRequest, InitVideoUploadResponse, UploadImageRequest, UploadImageResponse, UploadVideoPartRequest, UploadVideoPartResponse } from "../schemas/media-space.js";
import { ShopeeConfig } from "../sdk.js";
import { BaseManager } from "./base.manager.js";
import { RequestOptions } from "../schemas/fetch.js";
export declare class MediaSpaceManager extends BaseManager {
    constructor(config: ShopeeConfig);
    /**
     * Cancel a video upload session
     *
     * @param {CancelVideoUploadRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<CancelVideoUploadResponse>} Promise resolving to the response
     */
    cancelVideoUpload(params: CancelVideoUploadRequest, options?: RequestOptions): Promise<CancelVideoUploadResponse>;
    /**
     * Complete the video upload and starts the transcoding process when all parts are uploaded successfully.
     *
     * @param {CompleteVideoUploadRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<CompleteVideoUploadResponse>} Promise resolving to the response
     */
    completeVideoUpload(params: CompleteVideoUploadRequest, options?: RequestOptions): Promise<CompleteVideoUploadResponse>;
    /**
     * Query the upload status and result of video upload.
     *
     * @param {GetVideoUploadResultRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetVideoUploadResultResponse>} Promise resolving to the response
     */
    getVideoUploadResult(params: GetVideoUploadResultRequest, options?: RequestOptions): Promise<GetVideoUploadResultResponse>;
    /**
     * Initiate video upload session.Video duration should be between 10s and 60s (inclusive).
     *
     * @param {InitVideoUploadRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<InitVideoUploadResponse>} Promise resolving to the response
     */
    initVideoUpload(params: InitVideoUploadRequest, options?: RequestOptions): Promise<InitVideoUploadResponse>;
    /**
     * Use this API to upload multiple image files (less than 9 images).
     *
     * @param {UploadImageRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<UploadImageResponse>} Promise resolving to the response
     */
    uploadImage(params: UploadImageRequest, options?: RequestOptions): Promise<UploadImageResponse>;
    /**
     * Upload video file by part using the upload_id in initiate_video_upload.The request Content-Type of this API should be of multipart/form-data
     *
     * @param {UploadVideoPartRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<UploadVideoPartResponse>} Promise resolving to the response
     */
    uploadVideoPart(params: UploadVideoPartRequest, options?: RequestOptions): Promise<UploadVideoPartResponse>;
}
