type DocumentSharedEmailProps = {
  projectName: string;
  title: string;
  url: string;
  description?: string | null;
};

export default function DocumentSharedEmail({ projectName, title, url, description }: DocumentSharedEmailProps) {
  return (
    <div>
      <h1>New document for {projectName}</h1>
      <p>{title}</p>
      {description && <p>{description}</p>}
      <p>
        <a href={url}>Open document</a>
      </p>
    </div>
  );
}
