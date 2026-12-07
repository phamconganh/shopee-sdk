import { CancelVideoUploadRequest, CancelVideoUploadResponse, CompleteVideoUploadRequest, CompleteVideoUploadResponse, GetVideoUploadResultRequest, GetVideoUploadResultResponse, InitVideoUploadRequest, InitVideoUploadResponse, UploadImageRequest, UploadImageResponse, UploadVideoPartRequest, UploadVideoPartResponse } from "../schemas/media.js";
import { ShopeeConfig } from "../sdk.js";
import { BaseManager } from "./base.manager.js";
import { RequestOptions } from "../schemas/fetch.js";
export declare class MediaManager extends BaseManager {
    constructor(config: ShopeeConfig);
    /**
     * Use this API to cancel an ongoing video upload task. If the upload has already succeeded, failed, or been cancelled, this operation will fail and return error.
     *
     * @param {CancelVideoUploadRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<CancelVideoUploadResponse>} Promise resolving to the response
     */
    cancelVideoUpload(params: CancelVideoUploadRequest, options?: RequestOptions): Promise<CancelVideoUploadResponse>;
    /**
     * Use this API to finalize a video upload task. Once called, the system will transcode all uploaded video parts and prepare the video for use. All parts must be fully uploaded before calling this API.
     *
     * @param {CompleteVideoUploadRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<CompleteVideoUploadResponse>} Promise resolving to the response
     */
    completeVideoUpload(params: CompleteVideoUploadRequest, options?: RequestOptions): Promise<CompleteVideoUploadResponse>;
    /**
     * Use this API to retrieve the current status and result of a video upload task. You can also use video_upload_result_push to get notified immediately when a video upload reaches a final status (SUCCEEDED, FAILED, or CANCELLED).
     *
     * @param {GetVideoUploadResultRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<GetVideoUploadResultResponse>} Promise resolving to the response
     */
    getVideoUploadResult(params: GetVideoUploadResultRequest, options?: RequestOptions): Promise<GetVideoUploadResultResponse>;
    /**
     * Use this API to initialize a new video upload task and obtain a unique upload session ID.
     *
     * @param {InitVideoUploadRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<InitVideoUploadResponse>} Promise resolving to the response
     */
    initVideoUpload(params: InitVideoUploadRequest, options?: RequestOptions): Promise<InitVideoUploadResponse>;
    /**
     * Use this API to upload images and support different business scenarios through business and scene parameters.
     *
     * @param {UploadImageRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<UploadImageResponse>} Promise resolving to the response
     */
    uploadImage(params: UploadImageRequest, options?: RequestOptions): Promise<UploadImageResponse>;
    /**
     * Use this API to upload a video file in parts.
     *
     * @param {UploadVideoPartRequest} params Request parameters
     * @param {RequestOptions} options Per-call options such as signal, timeout_ms and retry
     * @returns {Promise<UploadVideoPartResponse>} Promise resolving to the response
     */
    uploadVideoPart(params: UploadVideoPartRequest, options?: RequestOptions): Promise<UploadVideoPartResponse>;
}
