import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { BackLink } from '@/components/back-link';
import { ArticleForm, DeleteArticleButton } from '@/components/kb/article-form';
import { Separator } from '@/components/ui/separator';
import { getDb } from '@/db';
import { requireStaff } from '@/lib/session';
import { getArticle } from '@/server/kb';
import { deleteArticleAction, saveArticleAction } from '../../actions';

export const metadata: Metadata = { title: 'Edit article' };

export default async function EditArticlePage({
  params,
}: PageProps<'/kb/[slug]/edit'>) {
  const { slug } = await params;
  const user = await requireStaff();
  const article = await getArticle(await getDb(), user, slug);
  if (!article) notFound();

  return (
    <div className="flex flex-col gap-6">
      <BackLink href={`/kb/${article.slug}`}>Back to the article</BackLink>
      <h1 className="text-2xl font-semibold tracking-tight">Edit article</h1>

      <ArticleForm
        action={saveArticleAction.bind(null, article.id)}
        article={article}
      />

      <Separator className="max-w-3xl" />

      <div className="flex max-w-3xl flex-wrap items-center justify-between gap-3">
        <p className="text-muted-foreground text-sm">
          Deleting removes the article for everyone.
        </p>
        <DeleteArticleButton
          action={deleteArticleAction.bind(null, article.id)}
        />
      </div>
    </div>
  );
}
