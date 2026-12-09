'use client';

import { useEffect, useState } from 'react';
import type { ExplainerItem } from '@easypeasy/shared';
import { PUBLIC_API_BASE } from '@/lib/api';

interface SubmissionsData {
  partner: Array<{ id: string; brand: string; email: string; format: string; brief: string }>;
  suggest: Array<{ id: string; category: string; topic: string }>;
  newsletter: Array<{ id: string; email: string }>;
}

export default function AdminPage() {
  const [authed, setAuthed] = useState(false);
  const [checking, setChecking] = useState(true);
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [status, setStatus] = useState('');

  const [items, setItems] = useState<ExplainerItem[]>([]);
  const [subs, setSubs] = useState<SubmissionsData>({
    partner: [],
    suggest: [],
    newsletter: [],
  });

  const [slug, setSlug] = useState('');
  const [question, setQuestion] = useState('');
  const [category, setCategory] = useState<'Personal Finance' | 'Tech & Hardware'>(
    'Personal Finance'
  );
  const [videoDuration, setVideoDuration] = useState('0:58');
  const [videoTitle, setVideoTitle] = useState('');
  const [videoSummary, setVideoSummary] = useState('');
  const [youtubeUrl, setYoutubeUrl] = useState('');
  const [instagramUrl, setInstagramUrl] = useState('');
  const [tldr, setTldr] = useState('');
  const [analogyTitle, setAnalogyTitle] = useState('');
  const [analogyText, setAnalogyText] = useState('');
  const [takeaways, setTakeaways] = useState('');
  const [details, setDetails] = useState('');
  const [featuredVideo, setFeaturedVideo] = useState(true);

  async function loadDashboard() {
    const [expRes, subRes] = await Promise.all([
      fetch(`${PUBLIC_API_BASE}/explainers`, { credentials: 'include' }),
      fetch(`${PUBLIC_API_BASE}/forms/submissions`, { credentials: 'include' }),
    ]);
    if (expRes.ok) setItems((await expRes.json()) as ExplainerItem[]);
    if (subRes.ok) setSubs((await subRes.json()) as SubmissionsData);
  }

  useEffect(() => {
    fetch(`${PUBLIC_API_BASE}/auth/me`, { credentials: 'include' })
      .then((res) => res.json())
      .then((data: { authenticated?: boolean }) => {
        if (data.authenticated) {
          setAuthed(true);
          void loadDashboard();
        }
      })
      .finally(() => setChecking(false));
  }, []);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setAuthError('');
    const res = await fetch(`${PUBLIC_API_BASE}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ password }),
    });
    if (res.ok) {
      setAuthed(true);
      await loadDashboard();
    } else if (res.status === 401) {
      setAuthError('Incorrect admin password.');
    } else {
      setAuthError(`API error (${res.status}). Make sure apps/api is running on port 4000.`);
    }
  }

  async function handleLogout() {
    await fetch(`${PUBLIC_API_BASE}/auth/logout`, {
      method: 'POST',
      credentials: 'include',
    });
    setAuthed(false);
  }

  function clearForm() {
    setSlug('');
    setQuestion('');
    setCategory('Personal Finance');
    setVideoDuration('0:58');
    setVideoTitle('');
    setVideoSummary('');
    setYoutubeUrl('');
    setInstagramUrl('');
    setTldr('');
    setAnalogyTitle('');
    setAnalogyText('');
    setTakeaways('');
    setDetails('');
    setFeaturedVideo(true);
  }

  function populateForm(it: ExplainerItem) {
    setSlug(it.slug);
    setQuestion(it.question);
    setCategory(it.category);
    setVideoDuration(it.videoDuration);
    setVideoTitle(it.videoTitle);
    setVideoSummary(it.videoSummary);
    setYoutubeUrl(it.youtubeUrl);
    setInstagramUrl(it.instagramUrl);
    setTldr(it.tldr);
    setAnalogyTitle(it.analogyTitle);
    setAnalogyText(it.analogyText);
    setTakeaways(it.takeaways.join('\n'));
    setDetails(it.details.join('\n'));
    setFeaturedVideo(it.featuredVideo);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setStatus('Saving...');
    const res = await fetch(`${PUBLIC_API_BASE}/explainers`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({
        slug: slug.trim() || undefined,
        question: question.trim(),
        category,
        videoDuration: videoDuration.trim() || '0:60',
        videoTitle: videoTitle.trim(),
        videoSummary: videoSummary.trim(),
        youtubeUrl: youtubeUrl.trim(),
        instagramUrl: instagramUrl.trim(),
        tldr: tldr.trim(),
        analogyTitle: analogyTitle.trim(),
        analogyText: analogyText.trim(),
        takeaways: takeaways
          .split('\n')
          .map((s) => s.trim())
          .filter(Boolean),
        details: details
          .split('\n')
          .map((s) => s.trim())
          .filter(Boolean),
        featuredVideo,
      }),
    });
    if (res.ok) {
      clearForm();
      setStatus('AEO saved to NestJS backend!');
      await loadDashboard();
    } else {
      const err = (await res.json()) as { message?: string };
      setStatus(err.message || 'Failed to save AEO.');
    }
  }

  async function handleDelete(targetSlug: string) {
    if (!confirm('Delete this AEO explainer?')) return;
    const res = await fetch(`${PUBLIC_API_BASE}/explainers/${encodeURIComponent(targetSlug)}`, {
      method: 'DELETE',
      credentials: 'include',
    });
    if (res.ok) {
      setStatus('Deleted from NestJS backend.');
      await loadDashboard();
    }
  }

  if (checking) {
    return <div className="epe-container py-16 text-sm">Checking session...</div>;
  }

  if (!authed) {
    return (
      <div className="epe-container grid min-h-[70vh] place-items-center py-12">
        <form onSubmit={handleLogin} className="epe-card w-full max-w-sm p-7">
          <h1 className="mb-2 text-xl font-extrabold">Easy Peasy AEO Admin</h1>
          <p className="mb-4 text-sm text-[#4b5563]">
            Sign in to publish AEO explainers &amp; view form submissions.
          </p>
          {authError && <p className="mb-3 text-xs font-bold text-red-600">{authError}</p>}
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Admin Password"
            required
            className="mb-3 w-full rounded-lg border-[1.5px] border-[#14171f] px-3 py-2.5 text-sm"
          />
          <button type="submit" className="epe-btn epe-btn-yellow w-full">
            Sign In
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="epe-container py-9">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold">Easy Peasy AEO &amp; Forms Admin</h1>
          <p className="text-sm text-[#4b5563]">
            Connected via <code>{PUBLIC_API_BASE}</code> to NestJS + Prisma backend
          </p>
        </div>
        <button type="button" onClick={handleLogout} className="epe-btn epe-btn-dark">
          Log Out
        </button>
      </div>

      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        <form onSubmit={handleSave} className="epe-card grid gap-3 p-6">
          <h2 className="text-lg font-extrabold">Publish / Edit AEO Explainer</h2>
          {status && (
            <div className="rounded-lg border-[1.5px] border-[#14171f] bg-[#fef08a] px-3 py-2 text-xs font-bold">
              {status}
            </div>
          )}

          <label className="grid gap-1 text-xs font-bold">
            AEO Question (H1)
            <input
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              required
              className="rounded-lg border-[1.5px] border-[#14171f] px-3 py-2 text-sm font-normal"
            />
          </label>

          <div className="grid grid-cols-2 gap-3">
            <label className="grid gap-1 text-xs font-bold">
              Category
              <select
                value={category}
                onChange={(e) =>
                  setCategory(e.target.value as 'Personal Finance' | 'Tech & Hardware')
                }
                className="rounded-lg border-[1.5px] border-[#14171f] px-3 py-2 text-sm font-normal"
              >
                <option value="Personal Finance">Personal Finance</option>
                <option value="Tech & Hardware">Tech &amp; Hardware</option>
              </select>
            </label>
            <label className="grid gap-1 text-xs font-bold">
              Duration
              <input
                value={videoDuration}
                onChange={(e) => setVideoDuration(e.target.value)}
                className="rounded-lg border-[1.5px] border-[#14171f] px-3 py-2 text-sm font-normal"
              />
            </label>
          </div>

          <label className="grid gap-1 text-xs font-bold">
            Video Title
            <input
              value={videoTitle}
              onChange={(e) => setVideoTitle(e.target.value)}
              required
              className="rounded-lg border-[1.5px] border-[#14171f] px-3 py-2 text-sm font-normal"
            />
          </label>

          <label className="grid gap-1 text-xs font-bold">
            Video Summary
            <textarea
              rows={2}
              value={videoSummary}
              onChange={(e) => setVideoSummary(e.target.value)}
              required
              className="rounded-lg border-[1.5px] border-[#14171f] px-3 py-2 text-sm font-normal"
            />
          </label>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <label className="grid gap-1 text-xs font-bold">
              YouTube URL
              <input
                type="url"
                value={youtubeUrl}
                onChange={(e) => setYoutubeUrl(e.target.value)}
                required
                className="rounded-lg border-[1.5px] border-[#14171f] px-3 py-2 text-sm font-normal"
              />
            </label>
            <label className="grid gap-1 text-xs font-bold">
              Instagram URL
              <input
                type="url"
                value={instagramUrl}
                onChange={(e) => setInstagramUrl(e.target.value)}
                required
                className="rounded-lg border-[1.5px] border-[#14171f] px-3 py-2 text-sm font-normal"
              />
            </label>
          </div>

          <label className="grid gap-1 text-xs font-bold">
            TL;DR Direct Answer
            <textarea
              rows={3}
              value={tldr}
              onChange={(e) => setTldr(e.target.value)}
              required
              className="rounded-lg border-[1.5px] border-[#14171f] px-3 py-2 text-sm font-normal"
            />
          </label>

          <label className="grid gap-1 text-xs font-bold">
            Analogy Title
            <input
              value={analogyTitle}
              onChange={(e) => setAnalogyTitle(e.target.value)}
              required
              className="rounded-lg border-[1.5px] border-[#14171f] px-3 py-2 text-sm font-normal"
            />
          </label>

          <label className="grid gap-1 text-xs font-bold">
            Analogy Explanation
            <textarea
              rows={2}
              value={analogyText}
              onChange={(e) => setAnalogyText(e.target.value)}
              required
              className="rounded-lg border-[1.5px] border-[#14171f] px-3 py-2 text-sm font-normal"
            />
          </label>

          <label className="grid gap-1 text-xs font-bold">
            Key Takeaways (one per line)
            <textarea
              rows={3}
              value={takeaways}
              onChange={(e) => setTakeaways(e.target.value)}
              required
              className="rounded-lg border-[1.5px] border-[#14171f] px-3 py-2 text-sm font-normal"
            />
          </label>

          <label className="grid gap-1 text-xs font-bold">
            Extra Paragraphs (optional, one per line)
            <textarea
              rows={2}
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              className="rounded-lg border-[1.5px] border-[#14171f] px-3 py-2 text-sm font-normal"
            />
          </label>

          <label className="flex items-center gap-2 text-xs font-semibold">
            <input
              type="checkbox"
              checked={featuredVideo}
              onChange={(e) => setFeaturedVideo(e.target.checked)}
            />
            Show in Featured Shorts &amp; Reels grid
          </label>

          <div className="flex gap-2.5 pt-2">
            <button type="submit" className="epe-btn epe-btn-yellow flex-1">
              Save &amp; Publish AEO
            </button>
            <button type="button" onClick={clearForm} className="epe-btn epe-btn-white">
              Clear
            </button>
          </div>
        </form>

        <div className="grid gap-5">
          <div className="epe-card p-5">
            <h2 className="mb-3 text-lg font-extrabold">Published AEOs ({items.length})</h2>
            <div className="grid gap-3">
              {items.map((item) => (
                <div
                  key={item.slug}
                  className="rounded-xl border-[1.5px] border-[#14171f] bg-[#faf8f2] p-3.5"
                >
                  <div className="text-sm font-extrabold">{item.question}</div>
                  <div className="mono mt-1 text-[0.72rem] text-[#6b7280]">
                    {item.category} · {item.updatedAt}
                  </div>
                  <div className="mt-2.5 flex gap-2">
                    <button
                      type="button"
                      onClick={() => populateForm(item)}
                      className="epe-btn epe-btn-white px-3 py-1.5 text-xs"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => void handleDelete(item.slug)}
                      className="epe-btn epe-btn-dark px-3 py-1.5 text-xs"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="epe-card p-5 text-xs">
            <h2 className="mb-3 text-lg font-extrabold">Form Submissions</h2>
            <p className="mb-1">
              <strong>Partner Inquiries:</strong> {subs.partner.length}
            </p>
            <p className="mb-1">
              <strong>Topic Suggestions:</strong> {subs.suggest.length}
            </p>
            <p className="mb-3">
              <strong>Newsletter Subscribers:</strong> {subs.newsletter.length}
            </p>
            {subs.partner.slice(0, 5).map((p) => (
              <div key={p.id} className="border-t border-[#e5e0d4] py-1.5">
                🤝 {p.brand} ({p.email}) — {p.format}
              </div>
            ))}
            {subs.suggest.slice(0, 5).map((s) => (
              <div key={s.id} className="border-t border-[#e5e0d4] py-1.5">
                💡 [{s.category}] {s.topic}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
