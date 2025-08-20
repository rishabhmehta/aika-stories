import { BsFileMusic } from 'react-icons/bs';
import {
  FileInput,
  FileUploader,
  FileUploaderContent,
  FileUploaderItem,
} from '@/components/ui/file-input/file-upload';
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogTitle,
} from '@/components/ui/dialog';
import { formatDuration } from '@/utils/audio-utils';
import { useCallback, useMemo, useState } from 'react';
import { generateSignedUrl } from '@/api/files';
import { AudioFile } from '@/interfaces/audios';

type AudioFileUploaderProps = {
  audioFiles: AudioFile[] | File[];
  audioDurations: Record<string, number>;
  onValueChange: (files: File[]) => void;
  onBlur: () => void;
  defaultFileDuration?: number;
  disabled?: boolean;
};

export const AudioFileUploader = ({
  audioFiles,
  audioDurations,
  onValueChange,
  onBlur,
  defaultFileDuration,
  disabled = false,
}: AudioFileUploaderProps) => {
  const [signedUrls, setSignedUrls] = useState<Record<string, string>>({});

  const stringAudioFiles = useMemo(
    () => audioFiles.filter((file) => !(file instanceof File)) as AudioFile[],
    [audioFiles],
  );

  const resolveSignedUrl = useCallback(async (file: AudioFile) => {
    try {
      const res = await generateSignedUrl(file.fileName, file.fileType);
      const url = res.data;
      // Cache by file id for consistent lookups
      setSignedUrls((prev) => ({ ...prev, [file._id]: url }));
      return url;
    } catch {
      // fallback to raw URL if signing fails
      return file.url;
    }
  }, []);

  return (
    <FileUploader
      value={audioFiles as File[]}
      onBlur={onBlur}
      onValueChange={onValueChange}
      disabled={disabled}
      hideRemoveButton={disabled}
      dropzoneOptions={{
        maxFiles: 5,
        accept: {
          'audio/*': ['.mp3', '.wav'],
        },
        maxSize: 100 * 1024 * 1024,
      }}
      reSelect={true}
    >
      <FileInput className="flex items-center justify-between gap-4 rounded-md border border-dashed p-4">
        <div className="flex items-center gap-6">
          <BsFileMusic />
          <div className="flex flex-col gap-1">
            <h2 className="text-base font-bold text-black">
              Upload Audio File
            </h2>
            <p className="text-grayscale-500 text-xs font-medium">
              It can be an audio file in MP3 or WAV format, size no more than
              100MB
            </p>
          </div>
        </div>
      </FileInput>
      <FileUploaderContent>
        {audioFiles[0] instanceof File &&
          ((audioFiles as File[]) ?? []).map((file, idx) => (
            <FileUploaderItem
              key={file.name}
              index={idx}
              uploadProgress={100}
              className="flex items-center justify-between rounded-md border p-4"
            >
              <BsFileMusic className="size-3" />
              <div className="mr-6 flex grow items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-medium">{file.name}</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="text-muted-foreground flex flex-col items-end text-xs">
                    <div>{(file.size / 1024 / 1024).toFixed(1)} MB</div>
                    {audioDurations[file.name] && (
                      <div className="text-primary">
                        Duration: {formatDuration(audioDurations[file.name])}
                      </div>
                    )}
                  </div>
                  <Dialog>
                    <DialogTrigger asChild>
                      <button
                        className="cursor-pointer text-xs font-bold"
                        type="button"
                        tabIndex={0}
                      >
                        Play
                      </button>
                    </DialogTrigger>
                    <DialogContent className="max-w-full">
                      <DialogTitle>Audio Preview</DialogTitle>
                      {file && (
                        <audio
                          controls
                          className="mt-4 w-full"
                          autoPlay
                          src={URL.createObjectURL(file)}
                        >
                          <track kind="captions" />
                          Your browser does not support the audio element.
                        </audio>
                      )}
                    </DialogContent>
                  </Dialog>
                </div>
              </div>
            </FileUploaderItem>
          ))}
        {(stringAudioFiles ?? []).map((file, idx) => (
          <FileUploaderItem
            key={file._id}
            index={idx}
            uploadProgress={100}
            className="flex items-center justify-between rounded-md border p-4"
          >
            <BsFileMusic className="size-3" />
            <div className="mr-6 flex grow items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="text-xs font-medium">
                  {file.url.split('/').pop()}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <div className="text-muted-foreground flex flex-col items-end text-xs">
                  {defaultFileDuration && (
                    <div className="text-primary">
                      Duration: {formatDuration(Number(defaultFileDuration))}
                    </div>
                  )}
                </div>
                <Dialog>
                  <DialogTrigger asChild>
                    <button
                      className="cursor-pointer text-xs font-bold"
                      type="button"
                      tabIndex={0}
                      onClick={async () => {
                        // Pre-resolve signed URL before dialog content renders
                        await resolveSignedUrl(file);
                      }}
                    >
                      Play
                    </button>
                  </DialogTrigger>
                  <DialogContent className="max-w-full">
                    <DialogTitle>Audio Preview</DialogTitle>
                    {(signedUrls[file._id] || file.url) && (
                      <audio
                        controls
                        className="mt-4 w-full"
                        autoPlay
                        src={signedUrls[file._id] ?? file.url}
                      >
                        <track kind="captions" />
                        Your browser does not support the audio element.
                      </audio>
                    )}
                  </DialogContent>
                </Dialog>
              </div>
            </div>
          </FileUploaderItem>
        ))}
      </FileUploaderContent>
    </FileUploader>
  );
};
