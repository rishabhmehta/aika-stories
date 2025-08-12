export const metadata = {
  title: 'Content Page - Saarthi',
  description: 'Saarthi Content Page',
};

export default function ContentLayout({
  children,
  modal,
}: {
  children: React.ReactNode;
  modal: React.ReactNode;
}) {
  return (
    <>
      {children}
      {modal}
    </>
  );
}
