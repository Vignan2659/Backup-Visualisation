import { RepositoryForm } from "../RepositoryForm";

export default function RepositoryFormExample() {
  return (
    <div className="max-w-2xl">
      <RepositoryForm onSubmit={(data) => console.log("Submitted:", data)} />
    </div>
  );
}
