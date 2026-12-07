import { useState, useEffect, FormEvent, ChangeEvent } from 'react';
import {
  BookOpen,
  Plus,
  Edit,
  Trash2,
  Search,
  Loader2,
  X,
  Upload,
  Eye,
  EyeOff,
  ExternalLink,
  Database,
  AlertTriangle,
  Star,
  Image as ImageIcon,
} from 'lucide-react';
import { api, StoryItem } from '@/services/api';

const PRESET_CATEGORIES = [
  'Elimination of Child Labour',
  'Education & Child Welfare',
  'Climate Action',
  'Community outreach',
  'Partnership',
];

function compressImageToDataUrl(file: File, maxDim = 1000): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Failed to read image file'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Invalid image file'));
      img.onload = () => {
        let { width, height } = img;
        if (width > maxDim || height > maxDim) {
          if (width > height) {
            height = Math.round((height * maxDim) / width);
            width = maxDim;
          } else {
            width = Math.round((width * maxDim) / height);
            height = maxDim;
          }
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(reader.result as string);
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', 0.82));
      };
      img.src = reader.result as string;
    };
    reader.readAsDataURL(file);
  });
}

export default function AdminStoriesPage() {
  const [stories, setStories] = useState<StoryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingStory, setEditingStory] = useState<StoryItem | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [uploadingCover, setUploadingCover] = useState(false);
  const [uploadingGallery, setUploadingGallery] = useState(false);
  const [neonConnected, setNeonConnected] = useState<boolean | null>(null);
  const [galleryUrlInput, setGalleryUrlInput] = useState('');

  // Form states
  const [title, setTitle] = useState('');
  const [slug, setSlug] = useState('');
  const [category, setCategory] = useState(PRESET_CATEGORIES[0]);
  const [summary, setSummary] = useState('');
  const [bodyText, setBodyText] = useState('');
  const [image, setImage] = useState('');
  const [gallery, setGallery] = useState<string[]>([]);
  const [featured, setFeatured] = useState(true);
  const [published, setPublished] = useState(true);
  const [displayOrder, setDisplayOrder] = useState<number>(1);

  useEffect(() => {
    loadStories();
    api
      .checkHealth()
      .then((res) => setNeonConnected(res.neonConnected))
      .catch(() => setNeonConnected(false));
  }, []);

  async function loadStories() {
    setLoading(true);
    try {
      const data = await api.getAdminStories();
      setStories(data);
    } catch (err) {
      console.error('Failed to load stories:', err);
    } finally {
      setLoading(false);
    }
  }

  function openCreateModal() {
    setEditingStory(null);
    setTitle('');
    setSlug('');
    setCategory(PRESET_CATEGORIES[0]);
    setSummary('');
    setBodyText('');
    setImage('');
    setGallery([]);
    setGalleryUrlInput('');
    setFeatured(true);
    setPublished(true);
    setDisplayOrder(1);
    setIsModalOpen(true);
  }

  function openEditModal(story: StoryItem) {
    setEditingStory(story);
    setTitle(story.title);
    setSlug(story.slug);
    setCategory(story.category);
    setSummary(story.summary);
    setBodyText((story.body || []).join('\n\n'));
    setImage(story.image || '');
    setGallery(story.gallery || []);
    setGalleryUrlInput('');
    setFeatured(Boolean(story.featured));
    setPublished(story.published !== false);
    setDisplayOrder(story.display_order ?? 1);
    setIsModalOpen(true);
  }

  async function handleCoverUpload(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingCover(true);
    try {
      const dataUrl = await compressImageToDataUrl(file);
      setImage(dataUrl);
      if (!gallery.includes(dataUrl)) {
        setGallery((prev) => [dataUrl, ...prev]);
      }
    } catch (err: any) {
      alert(err.message || 'Failed to process cover image');
    } finally {
      setUploadingCover(false);
    }
  }

  async function handleGalleryUpload(e: ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;
    setUploadingGallery(true);
    try {
      const compressed = await Promise.all(files.map((f) => compressImageToDataUrl(f)));
      setGallery((prev) => [...prev, ...compressed]);
      if (!image && compressed[0]) {
        setImage(compressed[0]);
      }
    } catch (err: any) {
      alert(err.message || 'Failed to process gallery photos');
    } finally {
      setUploadingGallery(false);
      e.target.value = '';
    }
  }

  function addGalleryUrl() {
    const trimmed = galleryUrlInput.trim();
    if (!trimmed) return;
    setGallery((prev) => (prev.includes(trimmed) ? prev : [...prev, trimmed]));
    if (!image) setImage(trimmed);
    setGalleryUrlInput('');
  }

  function removeGalleryItem(idx: number) {
    const target = gallery[idx];
    const next = gallery.filter((_, i) => i !== idx);
    setGallery(next);
    if (image === target) {
      setImage(next[0] || '');
    }
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitting(true);

    const paragraphs = bodyText
      .split(/\n\s*\n/)
      .map((p) => p.trim())
      .filter(Boolean);
    const computedSlug =
      (slug || title)
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '') || `story-${Date.now()}`;
    const coverImage = image || gallery[0] || '/images/field/childrens-day-books.jpg';
    const finalGallery = gallery.length > 0 ? gallery : [coverImage];

    const payload: Partial<StoryItem> = {
      title,
      slug: computedSlug,
      category,
      summary,
      body: paragraphs.length > 0 ? paragraphs : [summary],
      image: coverImage,
      gallery: finalGallery,
      featured,
      published,
      display_order: Number(displayOrder) || 1,
    };

    try {
      if (editingStory?.id) {
        const updated = await api.updateAdminStory(editingStory.id, payload);
        setStories((prev) => prev.map((s) => (s.id === editingStory.id ? updated : s)));
      } else {
        const created = await api.createAdminStory(payload);
        setStories((prev) => [created, ...prev]);
      }
      setIsModalOpen(false);
    } catch (err: any) {
      alert(err.message || 'Failed to save story');
    } finally {
      setSubmitting(false);
    }
  }

  async function togglePublished(story: StoryItem) {
    if (!story.id) return;
    try {
      const updated = await api.updateAdminStory(story.id, { published: story.published === false });
      setStories((prev) => prev.map((s) => (s.id === story.id ? updated : s)));
    } catch (err: any) {
      alert(err.message || 'Failed to update story status');
    }
  }

  async function handleDelete(id?: string) {
    if (!id) return;
    if (!confirm('Are you sure you want to delete this story? This cannot be undone.')) return;
    try {
      await api.deleteAdminStory(id);
      setStories((prev) => prev.filter((s) => s.id !== id));
    } catch (err: any) {
      alert(err.message || 'Failed to delete story');
    }
  }

  const filtered = stories.filter(
    (s) =>
      s.title.toLowerCase().includes(search.toLowerCase()) ||
      s.category.toLowerCase().includes(search.toLowerCase()) ||
      s.summary.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <h1 className="text-2xl font-display font-bold text-white flex items-center gap-2.5">
            <BookOpen className="h-6 w-6 text-amber-400" />
            Stories &amp; Field News
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            Publish field dispatches, ILO child labour elimination updates, climate action reports, and photo galleries.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href="/stories"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800 px-3.5 py-2 text-xs font-medium text-slate-300 hover:bg-slate-700 hover:text-white transition"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            View Stories Page
          </a>
          <button
            onClick={openCreateModal}
            className="inline-flex items-center gap-2 rounded-lg bg-amber-500 px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-amber-400 transition shadow-sm"
          >
            <Plus className="h-4 w-4" />
            Add Story
          </button>
        </div>
      </div>

      {neonConnected === false && (
        <div className="rounded-xl border border-amber-500/40 bg-amber-500/10 p-4 text-sm text-amber-200 flex items-start gap-3">
          <AlertTriangle className="h-5 w-5 text-amber-400 shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold text-amber-300 flex items-center gap-1.5">
              <Database className="h-4 w-4" />
              Neon Database Not Connected (<code className="font-mono text-xs bg-amber-500/20 px-1.5 py-0.5 rounded">DATABASE_URL</code> missing)
            </p>
            <p className="text-xs text-amber-200/80 mt-1">
              Changes made while disconnected from Neon are temporary across server restarts. Ensure <code className="font-mono">DATABASE_URL</code> is configured to persist stories permanently.
            </p>
          </div>
        </div>
      )}

      {/* Search bar */}
      <div className="relative max-w-md">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
        <input
          type="text"
          placeholder="Search stories by headline, category, or summary..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full rounded-lg border border-slate-800 bg-slate-900 pl-10 pr-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-amber-500 focus:outline-none"
        />
      </div>

      {/* Stories list */}
      {loading ? (
        <div className="flex h-64 items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-amber-400" />
        </div>
      ) : filtered.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-800 bg-slate-900/40 p-12 text-center">
          <BookOpen className="h-10 w-10 text-slate-500 mx-auto mb-3" />
          <p className="text-slate-300 font-medium">No stories found</p>
          <p className="text-slate-500 text-sm mt-1">Click &ldquo;Add Story&rdquo; to publish a new field report.</p>
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2">
          {filtered.map((story) => (
            <div
              key={story.id || story.slug}
              className={`rounded-xl border bg-slate-900/80 overflow-hidden flex flex-col justify-between transition ${
                story.published === false ? 'border-slate-800/60 opacity-65' : 'border-slate-800 hover:border-slate-700'
              }`}
            >
              <div className="flex flex-col sm:flex-row">
                <div className="relative sm:w-44 aspect-[16/10] sm:aspect-auto shrink-0 bg-slate-800 overflow-hidden">
                  <img
                    src={story.image}
                    alt={story.title}
                    className="h-full w-full object-cover"
                  />
                  {story.featured && (
                    <span className="absolute left-2 top-2 inline-flex items-center gap-1 rounded bg-amber-500 px-2 py-0.5 text-[10px] font-bold uppercase text-slate-950">
                      <Star className="h-3 w-3" /> Featured
                    </span>
                  )}
                </div>

                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-amber-400">
                        {story.category}
                      </span>
                      <span className="text-[11px] text-slate-500">
                        #{(story.display_order ?? 0)} · {(story.gallery || []).length} photos
                      </span>
                    </div>
                    <h3 className="mt-1 font-display font-bold text-white text-base line-clamp-2">
                      {story.title}
                    </h3>
                    <p className="mt-2 text-xs text-slate-400 line-clamp-3 leading-relaxed">
                      {story.summary}
                    </p>
                  </div>
                </div>
              </div>

              <div className="px-4 py-3 border-t border-slate-800/80 bg-slate-900/50 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => togglePublished(story)}
                    className={`inline-flex items-center gap-1 rounded px-2 py-1 text-xs font-medium transition ${
                      story.published !== false
                        ? 'text-emerald-400 bg-emerald-500/10 hover:bg-emerald-500/20'
                        : 'text-slate-400 bg-slate-800 hover:text-slate-200'
                    }`}
                  >
                    {story.published !== false ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
                    {story.published !== false ? 'Published' : 'Draft'}
                  </button>
                  <a
                    href={`/stories/${story.slug}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded px-2 py-1 text-xs text-slate-400 hover:text-white hover:bg-slate-800 transition"
                  >
                    <ExternalLink className="h-3 w-3" /> Preview
                  </a>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => openEditModal(story)}
                    className="rounded-lg p-2 text-slate-400 hover:bg-slate-800 hover:text-amber-400 transition"
                    title="Edit story"
                  >
                    <Edit className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(story.id)}
                    className="rounded-lg p-2 text-slate-400 hover:bg-rose-500/10 hover:text-rose-400 transition"
                    title="Delete story"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Create/Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4 overflow-y-auto">
          <div className="w-full max-w-2xl rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-2xl my-8 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <h2 className="text-lg font-display font-bold text-white">
                {editingStory ? 'Edit Story / Field Report' : 'Publish New Story'}
              </h2>
              <button
                onClick={() => setIsModalOpen(false)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-800 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1.5">
                  Headline / Title *
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g., Manai Profiles Youth Aged 15–17 Under ILO ACCEL Africa II Project"
                  className="w-full rounded-lg border border-slate-800 bg-slate-950 px-3.5 py-2.5 text-sm text-white focus:border-amber-500 focus:outline-none"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">
                    Category *
                  </label>
                  <input
                    type="text"
                    required
                    list="story-category-presets"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full rounded-lg border border-slate-800 bg-slate-950 px-3.5 py-2.5 text-sm text-white focus:border-amber-500 focus:outline-none"
                  />
                  <datalist id="story-category-presets">
                    {PRESET_CATEGORIES.map((c) => (
                      <option key={c} value={c} />
                    ))}
                  </datalist>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">
                    URL Slug (auto-generated if blank)
                  </label>
                  <input
                    type="text"
                    value={slug}
                    onChange={(e) => setSlug(e.target.value)}
                    placeholder="kuchiko-youth-profiling-ilo-accel-africa-ii"
                    className="w-full rounded-lg border border-slate-800 bg-slate-950 px-3.5 py-2.5 text-sm text-white font-mono focus:border-amber-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1.5">
                  Lead Summary (shown in cards and article header) *
                </label>
                <textarea
                  required
                  rows={2}
                  value={summary}
                  onChange={(e) => setSummary(e.target.value)}
                  placeholder="Concise summary of the field activity or programme..."
                  className="w-full rounded-lg border border-slate-800 bg-slate-950 px-3.5 py-2.5 text-sm text-white focus:border-amber-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1.5">
                  Full Article Body (separate paragraphs with a blank line) *
                </label>
                <textarea
                  required
                  rows={7}
                  value={bodyText}
                  onChange={(e) => setBodyText(e.target.value)}
                  placeholder="Write paragraph 1 here...&#10;&#10;Write paragraph 2 here..."
                  className="w-full rounded-lg border border-slate-800 bg-slate-950 px-3.5 py-2.5 text-sm text-white leading-relaxed focus:border-amber-500 focus:outline-none"
                />
              </div>

              {/* Cover Image */}
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1.5">
                  Cover Feature Photo
                </label>
                <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
                  {image && (
                    <img
                      src={image}
                      alt="Cover preview"
                      className="h-16 w-24 rounded-lg object-cover border border-slate-700 shrink-0"
                    />
                  )}
                  <div className="flex-1 w-full space-y-2">
                    <div className="flex items-center gap-2">
                      <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-slate-700 bg-slate-800 px-3.5 py-2 text-xs font-medium text-slate-200 hover:bg-slate-700 transition">
                        {uploadingCover ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Upload className="h-3.5 w-3.5" />}
                        {uploadingCover ? 'Processing...' : 'Upload Cover Photo'}
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleCoverUpload}
                          className="hidden"
                        />
                      </label>
                    </div>
                    <input
                      type="text"
                      value={image}
                      onChange={(e) => setImage(e.target.value)}
                      placeholder="/images/field/example.jpg or https://..."
                      className="w-full rounded-lg border border-slate-800 bg-slate-950 px-3 py-1.5 text-xs text-slate-300 focus:border-amber-500 focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Photo Gallery */}
              <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-4 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <label className="text-xs font-medium text-slate-300 flex items-center gap-1.5">
                    <ImageIcon className="h-4 w-4 text-amber-400" />
                    Field Photo Gallery ({gallery.length} photos)
                  </label>
                  <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800 px-3 py-1.5 text-xs font-medium text-slate-200 hover:bg-slate-700 transition">
                    {uploadingGallery ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Upload className="h-3.5 w-3.5" />}
                    {uploadingGallery ? 'Uploading...' : 'Add Gallery Photos'}
                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      onChange={handleGalleryUpload}
                      className="hidden"
                    />
                  </label>
                </div>

                <div className="flex gap-2">
                  <input
                    type="text"
                    value={galleryUrlInput}
                    onChange={(e) => setGalleryUrlInput(e.target.value)}
                    placeholder="Or paste photo path/URL (e.g. /images/field/photo.jpg)..."
                    className="flex-1 rounded-lg border border-slate-800 bg-slate-900 px-3 py-1.5 text-xs text-slate-300 focus:border-amber-500 focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={addGalleryUrl}
                    className="rounded-lg border border-slate-700 bg-slate-800 px-3 py-1.5 text-xs font-semibold text-slate-200 hover:bg-slate-700"
                  >
                    Add URL
                  </button>
                </div>

                {gallery.length > 0 && (
                  <div className="grid grid-cols-4 sm:grid-cols-6 gap-2 pt-1">
                    {gallery.map((src, idx) => (
                      <div key={`${src.slice(0, 30)}-${idx}`} className="relative group aspect-square rounded overflow-hidden border border-slate-800 bg-slate-900">
                        <img src={src} alt={`Gallery ${idx + 1}`} className="h-full w-full object-cover" />
                        <button
                          type="button"
                          onClick={() => removeGalleryItem(idx)}
                          className="absolute right-1 top-1 rounded-full bg-black/75 p-1 text-white opacity-0 group-hover:opacity-100 transition"
                          title="Remove photo"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Options */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">
                    Display Order (1 = top)
                  </label>
                  <input
                    type="number"
                    min={1}
                    value={displayOrder}
                    onChange={(e) => setDisplayOrder(Number(e.target.value))}
                    className="w-full rounded-lg border border-slate-800 bg-slate-950 px-3 py-2 text-sm text-white focus:border-amber-500 focus:outline-none"
                  />
                </div>

                <label className="flex items-center gap-2.5 text-sm text-slate-300 cursor-pointer pt-5">
                  <input
                    type="checkbox"
                    checked={featured}
                    onChange={(e) => setFeatured(e.target.checked)}
                    className="h-4 w-4 rounded border-slate-700 bg-slate-950 text-amber-500 focus:ring-amber-500"
                  />
                  Featured on Home
                </label>

                <label className="flex items-center gap-2.5 text-sm text-slate-300 cursor-pointer pt-5">
                  <input
                    type="checkbox"
                    checked={published}
                    onChange={(e) => setPublished(e.target.checked)}
                    className="h-4 w-4 rounded border-slate-700 bg-slate-950 text-amber-500 focus:ring-amber-500"
                  />
                  Published on site
                </label>
              </div>

              <div className="flex justify-end gap-3 border-t border-slate-800 pt-4 mt-4">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="rounded-lg border border-slate-700 px-4 py-2 text-sm font-medium text-slate-300 hover:bg-slate-800 transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 rounded-lg bg-amber-500 px-5 py-2 text-sm font-semibold text-slate-950 hover:bg-amber-400 disabled:opacity-50 transition"
                >
                  {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
                  {editingStory ? 'Save Changes' : 'Publish Story'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
