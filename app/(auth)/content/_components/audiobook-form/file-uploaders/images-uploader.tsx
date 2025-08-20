import Image from 'next/image';
import {
  FileInput,
  FileUploader,
  FileUploaderContent,
  FileUploaderItem,
} from '@/components/ui/file-input/file-upload';
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';

type ItemLike = File | string | { _id?: string; url: string };

type ImagesUploaderProps = {
  title: string;
  description?: string;
  items: ItemLike[];
  onValueChange: (files: File[]) => void;
  onBlur: () => void;
  disabled?: boolean;
  maxFiles?: number;
  accept?: string[]; // list of extensions like ['.jpg', '.png']
};

const getSrc = (item: ItemLike) => {
  if (item instanceof File) return URL.createObjectURL(item);
  if (typeof item === 'string') return item;
  return item.url;
};

const getKey = (item: ItemLike) => {
  if (item instanceof File) return item.name;
  if (typeof item === 'string') return item;
  return item._id ?? item.url;
};

const getName = (item: ItemLike) => {
  if (item instanceof File) return item.name;
  const src = typeof item === 'string' ? item : item.url;
  try {
    const u = new URL(src);
    return u.pathname.split('/').pop() || src;
  } catch {
    return src.split('/').pop() || src;
  }
};

export function ImagesUploader({
  title,
  description,
  items,
  onValueChange,
  onBlur,
  disabled = false,
  maxFiles = 5,
  accept = ['.jpg', '.jpeg', '.png', '.webp'],
}: ImagesUploaderProps) {
  return (
    <FileUploader
      value={(items.filter((i) => i instanceof File) as File[]) || []}
      onValueChange={onValueChange}
      onBlur={onBlur}
      disabled={disabled}
      hideRemoveButton={disabled}
      dropzoneOptions={{
        maxFiles,
        accept: {
          'image/*': accept,
        },
        maxSize: 5 * 1024 * 1024,
      }}
      reSelect={true}
    >
      <FileInput className="flex items-center justify-between gap-4 rounded-md border border-dashed p-4">
        <div className="flex w-full items-center justify-between gap-6">
          <div className="flex flex-col gap-1">
            <h2 className="text-base font-bold text-black">{title}</h2>
            {description && (
              <p className="text-grayscale-500 text-xs font-medium">
                {description}
              </p>
            )}
          </div>
        </div>
      </FileInput>
      <FileUploaderContent>
        {(items ?? []).map((item, idx) => (
          <FileUploaderItem
            key={getKey(item)}
            index={idx}
            uploadProgress={100}
            className="flex items-center justify-between gap-3 rounded-md border p-3"
          >
            <div className="flex grow items-center gap-3">
              {/* <Image
                src={getSrc(item)}
                alt="Image preview"
                width={56}
                height={56}
                className="size-14 rounded object-cover"
              /> */}
              <span className="text-xs font-medium">{getName(item)}</span>
            </div>
            <Dialog>
              <DialogTrigger asChild>
                <button
                  className="cursor-pointer text-xs font-bold"
                  type="button"
                  tabIndex={0}
                  aria-label="Preview image"
                >
                  Preview
                </button>
              </DialogTrigger>
              <DialogContent className="max-w-full">
                <DialogTitle>Image Preview</DialogTitle>
                <div className="mt-4 flex w-full items-center justify-center">
                  <div className="relative h-[45vh] w-full max-w-4xl">
                    <Image
                      src={getSrc(item)}
                      alt="Large preview"
                      fill
                      className="rounded object-contain"
                      sizes="100vw"
                      priority
                    />
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </FileUploaderItem>
        ))}
      </FileUploaderContent>
    </FileUploader>
  );
}

export default ImagesUploader;
