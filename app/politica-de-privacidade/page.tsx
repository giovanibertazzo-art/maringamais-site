import fs from "fs";
import path from "path";
import matter from "gray-matter";
import ReactMarkdown from "react-markdown";

export default function PoliticaPrivacidade() {
  const filePath = path.join(
    process.cwd(),
    "app/politica-de-privacidade/politica.md"
  );

  const fileContent = fs.readFileSync(filePath, "utf8");

  const { content } = matter(fileContent);

  return (
    <main className="min-h-screen bg-[#F8FAFC] px-6 py-12">
      <article className="mx-auto max-w-4xl rounded-2xl bg-white p-8 shadow-sm">
        <div className="prose prose-gray max-w-none">
          <ReactMarkdown>
            {content}
          </ReactMarkdown>
        </div>
      </article>
    </main>
  );
}