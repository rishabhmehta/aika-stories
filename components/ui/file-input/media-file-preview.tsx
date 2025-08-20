import { useEffect, useState } from 'react';
import ReactPlayer from 'react-player';
import { AvatarImage } from '../avatar';
interface VideoPlayerProps {
  src: string;
}
const VideoPlayer: React.FC<VideoPlayerProps> = ({ src }) => {
  return (
    <div className="mt-2 overflow-hidden rounded-lg">
      <ReactPlayer src={src} controls width="100%" height="auto" />
    </div>
  );
};

interface PreviewFileProps {
  file: File;
}

const PreviewFile: React.FC<PreviewFileProps> = ({ file }) => {
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const handleClose = () => {
    setPreviewUrl(null);
  };

  useEffect(() => {
    if (
      file.type.startsWith('image') ||
      file.type.startsWith('video') ||
      file.type === 'application/pdf'
    ) {
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
    } else {
      alert('Preview not available for this file type.');
    }
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        handleClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [file]);

  return (
    <div className="flex items-center gap-2">
      {previewUrl && (
        <div
          className="bg-opacity-70 fixed inset-0 z-50 flex items-center justify-center bg-black"
          role="button"
          tabIndex={0}
          onClick={handleClose} // Close when clicking on background
          onKeyDown={(e) => e.key === 'Enter' && handleClose()} // Close on Enter key
          aria-label="Close preview"
          aria-hidden={!previewUrl}
        >
          <div className="bg-opacity-50 fixed inset-0 flex items-center justify-center bg-black">
            {file.type !== 'application/pdf' && (
              <div className="relative max-w-lg rounded-lg bg-white p-4 shadow-lg">
                <button
                  className="absolute top-2 right-2 text-gray-700"
                  onClick={() => setPreviewUrl(null)}
                >
                  ✕
                </button>

                {file.type.startsWith('image') && (
                  <AvatarImage
                    src={previewUrl}
                    alt="Preview"
                    className="max-h-96 max-w-full"
                    width={800}
                    height={600}
                    onClick={(e) => e.stopPropagation()}
                  />
                )}

                {file.type.startsWith('video') && (
                  <button
                    onClick={(e) => e.stopPropagation()}
                    onKeyDown={(e) => e.stopPropagation()}
                  >
                    <VideoPlayer src={previewUrl} />
                  </button>
                )}
              </div>
            )}
            {file.type === 'application/pdf' && (
              <div className="relative h-[80vh] w-[80vw] rounded-lg bg-white p-4 shadow-lg">
                <button
                  className="absolute top-2 right-2 text-gray-700"
                  onClick={() => setPreviewUrl(null)}
                >
                  ✕
                </button>
                {file.type === 'application/pdf' && (
                  <iframe
                    src={previewUrl}
                    className="h-full w-full border"
                    title="PDF Preview"
                  />
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default PreviewFile;
