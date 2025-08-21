import ImagesUploader from '../../../../../../components/common/images-uploader';
import type { AudioFile } from '@/interfaces/audios';

type OgFilesUploaderProps = {
  ogFiles: AudioFile[] | File[];
  onValueChange: (files: File[]) => void;
  onBlur: () => void;
  disabled?: boolean;
};

export const OgFilesUploader = ({
  ogFiles,
  onValueChange,
  onBlur,
  disabled = false,
}: OgFilesUploaderProps) => {
  return (
    <ImagesUploader
      title="OG Images"
      description="Upload Open Graph images (JPG, PNG, WEBP). Up to 5 images."
      items={ogFiles as (File | { _id?: string; url: string })[]}
      onValueChange={onValueChange}
      onBlur={onBlur}
      disabled={disabled}
      maxFiles={5}
      accept={['.jpg', '.jpeg', '.png', '.webp']}
    />
  );
};

export default OgFilesUploader;
