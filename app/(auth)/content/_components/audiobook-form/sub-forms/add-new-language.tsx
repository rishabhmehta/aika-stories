import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';
import { useCreateForm } from '@/contexts/form-context';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createLanguage } from '@/api/languages';
import { toast } from '@/components/ui/toast';

export function AddNewLanguage({
  className,
  onClose,
}: {
  className?: string;
  onClose: () => void;
}) {
  const { register } = useCreateForm();

  const languageName = register({
    name: 'languageName',
    initialValue: '',
    required: true,
    validate: (value) => {
      if (!value) {
        return 'Language name is required';
      }
      return undefined;
    },
  });

  const queryClient = useQueryClient();

  const { mutate: addLanguage } = useMutation({
    mutationKey: ['languages'],
    mutationFn: createLanguage,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['languages'] });
      toast.success('Language added successfully');
      onClose();
    },
    onError: (error) => {
      toast.failed(error?.message || 'Something went wrong');
    },
  });

  const handleSubmit = (e?: React.FormEvent<HTMLFormElement>) => {
    if (e && typeof e.preventDefault === 'function') e.preventDefault();
    if (languageName.error) {
      return;
    }
    addLanguage({
      title: languageName.value,
      slug: languageName.value.toLowerCase().replace(/\s+/g, '-'),
      status: true,
    });
  };

  return (
    <div className={cn('grid items-start gap-4', className)}>
      <div className="grid gap-2">
        <Label className="text-xs" htmlFor="language-name">
          Language Name
        </Label>
        <Input
          id="language-name"
          type="text"
          placeholder="Language Name"
          value={languageName.value}
          onBlur={languageName.onBlur}
          onChange={(e) => languageName.onChange(e.target.value)}
        />
        {languageName.error && (
          <p className="text-failed text-xs">{languageName.error}</p>
        )}
      </div>

      <div className="flex items-center justify-end gap-2">
        <Button
          type="button"
          variant="secondary"
          className="w-fit rounded-full"
          onClick={onClose}
        >
          Cancel
        </Button>
        <Button
          type="button"
          className="w-fit rounded-full"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            handleSubmit();
          }}
        >
          Add
        </Button>
      </div>
    </div>
  );
}
