import { Link } from "react-router";

export default function ForbiddenPage() {
  return (
    <main className="container stack">
      <h1>Access denied</h1>
      <p>You do not have permission to view this page.</p>
      <Link to="/homepage">Back to home</Link>
    </main>
  );
}
