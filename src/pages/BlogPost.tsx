import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, Calendar, Clock, User } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { articles, getArticleBySlug } from "@/data/blogArticles";

const BlogPost = () => {
  const { slug } = useParams<{ slug: string }>();
  const article = slug ? getArticleBySlug(slug) : undefined;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [slug]);

  if (!article) {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        <Navbar />
        <main className="flex-1 flex items-center justify-center px-6 pt-28 pb-20">
          <div className="glass-card p-10 max-w-lg text-center space-y-5">
            <h1 className="text-2xl font-bold">Article Not Found</h1>
            <p className="text-muted-foreground">
              The insight you are looking for does not exist or may have been moved.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Button asChild>
                <Link to="/blog">Browse All Insights</Link>
              </Button>
              <Button variant="outline" asChild>
                <Link to="/">Back to Home</Link>
              </Button>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const relatedArticles = articles.filter((item) => item.slug !== article.slug);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />

      <main className="flex-1 pt-28 pb-24">
        <article className="container mx-auto px-6 max-w-4xl">
          {/* Back link */}
          <div className="mb-8">
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Latest Insights
            </Link>
          </div>

          {/* Header */}
          <header className="mb-10 space-y-5">
            <span className="inline-block text-xs font-semibold uppercase tracking-wider text-primary bg-primary/10 px-3 py-1 rounded-full">
              {article.category}
            </span>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-tight">
              {article.title}
            </h1>

            <p className="text-lg text-muted-foreground leading-relaxed">
              {article.excerpt}
            </p>

            <div className="flex flex-wrap items-center gap-6 pt-2 text-sm text-muted-foreground border-t border-border">
              <span className="flex items-center gap-2 pt-3">
                <User className="w-4 h-4 text-primary" />
                <span className="text-foreground font-medium">{article.author.name}</span>
                <span>· {article.author.role}</span>
              </span>
              <span className="flex items-center gap-1.5 pt-3">
                <Calendar className="w-4 h-4" />
                {article.date}
              </span>
              <span className="flex items-center gap-1.5 pt-3">
                <Clock className="w-4 h-4" />
                {article.readTime}
              </span>
            </div>
          </header>

          {/* Cover Image */}
          <div className="glass-card overflow-hidden mb-12">
            <img
              src={article.image}
              alt={article.title}
              className="w-full aspect-video object-cover"
            />
          </div>

          {/* Article Body */}
          <div className="space-y-10">
            {article.sections.map((section) => (
              <section key={section.heading} className="space-y-4">
                <h2 className="text-2xl font-semibold tracking-tight">
                  {section.heading}
                </h2>
                {section.paragraphs.map((paragraph, idx) => (
                  <p
                    key={idx}
                    className="text-muted-foreground leading-relaxed text-base sm:text-lg"
                  >
                    {paragraph}
                  </p>
                ))}
                {section.bullets && (
                  <ul className="space-y-3 pt-1">
                    {section.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-3 text-muted-foreground leading-relaxed"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2.5 shrink-0" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {section.callout && (
                  <blockquote className="glass-card border-l-4 border-l-primary p-6 text-foreground font-medium leading-relaxed">
                    {section.callout}
                  </blockquote>
                )}
              </section>
            ))}
          </div>

          {/* Related Posts */}
          <section className="mt-20 pt-12 border-t border-border">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-bold">More Insights</h2>
              <Button variant="ghost" asChild className="group">
                <Link to="/blog">
                  All Articles
                  <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              {relatedArticles.map((related) => (
                <Link
                  key={related.slug}
                  to={`/blog/${related.slug}`}
                  className="group glass-card overflow-hidden hover:border-primary/30 transition-all duration-300 block"
                >
                  <div className="h-40 bg-muted/30 relative overflow-hidden">
                    <img
                      src={related.image}
                      alt={related.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-card via-card/20 to-transparent" />
                    <div className="absolute bottom-3 left-4">
                      <span className="text-xs font-medium px-2.5 py-0.5 rounded-full bg-primary/20 backdrop-blur-sm text-primary">
                        {related.category}
                      </span>
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="font-semibold mb-1.5 group-hover:text-primary transition-colors line-clamp-2">
                      {related.title}
                    </h3>
                    <p className="text-muted-foreground text-sm line-clamp-2">
                      {related.excerpt}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        </article>
      </main>

      <Footer />
    </div>
  );
};

export default BlogPost;
