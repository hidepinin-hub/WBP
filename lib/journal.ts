import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const JOURNAL_DIR = path.join(process.cwd(), "content", "journal");

export type JournalFrontmatter = {
  title: string;
  description: string;
  category: string;
  date: string;
  excerpt: string;
};

export type JournalEntry = JournalFrontmatter & {
  slug: string;
};

export type JournalEntryWithContent = JournalEntry & {
  content: string;
};

/**
 * 記事取得の実装をここに集約する。将来microCMS等へ移行する場合は
 * このファイルの内部実装のみを差し替えれば呼び出し側に影響しない。
 */
export function getAllJournalEntries(): JournalEntry[] {
  const files = fs.readdirSync(JOURNAL_DIR).filter((file) => file.endsWith(".mdx"));

  const entries = files.map((file) => {
    const slug = file.replace(/\.mdx$/, "");
    const raw = fs.readFileSync(path.join(JOURNAL_DIR, file), "utf-8");
    const { data } = matter(raw);
    return { slug, ...(data as JournalFrontmatter) };
  });

  return entries.sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getJournalEntryBySlug(slug: string): JournalEntryWithContent | null {
  const filePath = path.join(JOURNAL_DIR, `${slug}.mdx`);
  if (!fs.existsSync(filePath)) {
    return null;
  }

  const raw = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter(raw);

  return { slug, content, ...(data as JournalFrontmatter) };
}

export function getJournalCategories(): string[] {
  const entries = getAllJournalEntries();
  return Array.from(new Set(entries.map((entry) => entry.category)));
}
