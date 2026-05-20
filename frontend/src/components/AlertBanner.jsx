import Alert from 'react-bootstrap/Alert';

export default function AlertBanner({ variant, message, onClose }) {
  if (!message) return null;

  return (
    <Alert
      variant={variant}
      dismissible={Boolean(onClose)}
      onClose={onClose}
      className="mb-3"
      role="alert"
    >
      {message}
    </Alert>
  );
}
