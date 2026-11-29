type ErrorMessageProps = {
  message: string;
};

export function ErrorMessage({ message }: ErrorMessageProps) {
  return (
    <p role="alert" className="rounded-[10px] bg-danger-weak px-3.5 py-3 text-sm text-danger">
      {message}
    </p>
  );
}
