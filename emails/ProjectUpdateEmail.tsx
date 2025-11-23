type ProjectUpdateEmailProps = {
  projectName: string;
  title: string;
  body: string;
};

export default function ProjectUpdateEmail({ projectName, title, body }: ProjectUpdateEmailProps) {
  return (
    <div>
      <h1>{projectName} update</h1>
      <p>{title}</p>
      <p>{body}</p>
    </div>
  );
}
