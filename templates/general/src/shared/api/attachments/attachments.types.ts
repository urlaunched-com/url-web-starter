export interface ITempAttachmentRequest {
  filename: string;
  acl?: string;
}

export interface ITempAttachmentUrlResponse {
  attachment: {
    public_url: string;
    presigned_url: string;
  };
}

export interface IUploadFileToServerRequest {
  uploadUrl: string;
  file: File;
}
