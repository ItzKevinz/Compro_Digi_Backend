import { getAllTemplates } from "./registry";

export default function TestRegistry() {
  const templates = getAllTemplates();

  return (
    <div>
      <h2>Template Registry</h2>

      <pre>{JSON.stringify(templates, null, 2)}</pre>
    </div>
  );
}
