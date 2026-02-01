import fs from "fs";
import path from "path";
import matter from "gray-matter";

const postsDirectory = path.join(process.cwd(), "content/blog");

export interface PostMetadata {
    title: string;
    date: string;
    excerpt: string;
    author: string;
    entities: string[];
    citations: { name: string; url: string }[];
    slug: string;
    cover?: string;
    category?: string;
}

const contentDirs = [
    "content/blog",
    "content/hallucinations",
    "content/geo-playbook",
    "content/visibility-index",
    "content/newsroom"
];

export function getSortedPostsData() {
    const allPosts = contentDirs.flatMap((dir) => {
        const fullDir = path.join(process.cwd(), dir);
        if (!fs.existsSync(fullDir)) return [];

        const fileNames = fs.readdirSync(fullDir);
        return fileNames
            .filter((fileName) => fileName.endsWith(".mdx"))
            .map((fileName) => {
                const slug = fileName.replace(/\.mdx$/, "");
                const fullPath = path.join(fullDir, fileName);
                const fileContents = fs.readFileSync(fullPath, "utf8");
                const matterResult = matter(fileContents);

                // Determine category from directory name
                const category = dir.split("/").pop();

                // Ensure date is a string (gray-matter might parse it if unquoted)
                const date = matterResult.data.date instanceof Date
                    ? matterResult.data.date.toISOString().split('T')[0]
                    : String(matterResult.data.date || "");

                return {
                    slug,
                    category, // Added category field
                    cover: matterResult.data.cover || null,
                    ...(matterResult.data as any),
                    date,
                };
            });
    });

    return allPosts.sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getPostData(slug: string) {
    let fullPath = "";
    let fileContents = "";
    let category = "";

    // Search for the file in all directories
    for (const dir of contentDirs) {
        const checkPath = path.join(process.cwd(), dir, `${slug}.mdx`);
        if (fs.existsSync(checkPath)) {
            fullPath = checkPath;
            fileContents = fs.readFileSync(fullPath, "utf8");
            category = dir.split("/").pop() || "blog";
            break;
        }
    }

    if (!fullPath) {
        throw new Error(`Post not found: ${slug}`);
    }

    const matterResult = matter(fileContents);

    // Ensure date is a string
    const date = matterResult.data.date instanceof Date
        ? matterResult.data.date.toISOString().split('T')[0]
        : String(matterResult.data.date || "");

    return {
        slug,
        category,
        content: matterResult.content,
        cover: matterResult.data.cover || null,
        ...(matterResult.data as any),
        date,
    };
}
