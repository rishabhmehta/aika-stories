import { format } from 'date-fns';

export function NotificationPreview({
  title,
  description,
  notificationType,
  targetAudience,
  isEditMode,
  defaultValues,
}: {
  title?: string;
  description?: string;
  notificationType?: string;
  targetAudience?: string;
  isEditMode?: boolean;
  defaultValues?: { createdAt?: string };
}) {
  return (
    <section>
      <h3 className="mb-3 text-lg font-semibold text-gray-800">Preview</h3>
      <div className="rounded-xl border bg-white p-4 shadow-sm">
        <header className="flex items-center justify-between text-gray-800">
          <span className="text-sm font-semibold">Aika Stories App</span>
          {isEditMode && defaultValues?.createdAt ? (
            <span className="text-xs text-gray-500">
              {format(new Date(defaultValues.createdAt), 'MMM dd, yyyy')}
            </span>
          ) : (
            <span className="text-xs text-gray-500">now</span>
          )}
        </header>

        <article className="mt-4 space-y-1 rounded-lg bg-gray-50 p-3">
          {title && (
            <span className="inline-block rounded bg-red-100 px-4 py-1 text-xs font-medium text-red-400">
              {notificationType}
            </span>
          )}
          <h4 className="text-xl font-bold text-gray-900">{title}</h4>
          <p className="text-sm text-gray-500">
            {description ? description.split(' ').slice(0, 7).join(' ') : ''}
            {description && description.split(' ').length > 7 ? '...' : ''}
          </p>
        </article>

        {title && (
          <footer className="mt-4 text-center text-xs font-medium text-gray-700">
            Audience: {targetAudience}
          </footer>
        )}
      </div>
    </section>
  );
}
