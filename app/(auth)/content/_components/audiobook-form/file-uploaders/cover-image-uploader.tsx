import ImagesUploader from '../../../../../../components/common/images-uploader';

type CoverImageUploaderProps = {
  coverImages: (File | string)[];
  onValueChange: (files: File[]) => void;
  onBlur: () => void;
  disabled?: boolean;
};

export const CoverImageUploader = ({
  coverImages,
  onValueChange,
  onBlur,
  disabled = false,
}: CoverImageUploaderProps) => {
  return (
    <ImagesUploader
      title="Audiobook Cover"
      description="JPG and PNG format, Aspect ratio 1:1"
      items={coverImages as (File | string)[]}
      onValueChange={onValueChange}
      onBlur={onBlur}
      disabled={disabled}
      maxFiles={1}
      accept={['.jpg', '.jpeg', '.png', '.webp']}
    />
  );
};
