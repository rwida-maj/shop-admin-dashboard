
export default function Loading({ error }) {
  if (error) {
    return (
      <p className="message error" role="alert">
        {error}
      </p>
    );
  }

  return (
    <p className="message" role="status">
      Loading shop data...
    </p>
  );
}
