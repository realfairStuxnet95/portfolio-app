<template>
  <section id="blog" class="blog-section">
    <div class="max-w-6xl mx-auto px-6">
      <div style="text-align:center;margin-bottom:56px;">
        <p class="section-label">THOUGHTS &amp; INSIGHTS</p>
        <h2 class="section-heading">From the <span style="color:var(--blue);">Blog</span></h2>
        <p style="color:var(--muted);font-size:0.95rem;margin-top:12px;max-width:500px;margin-left:auto;margin-right:auto;line-height:1.7;">
          Engineering lessons, fintech architecture, cloud patterns and tech perspectives from the field.
        </p>
      </div>

      <!-- Featured post -->
      <div class="card featured-card">
        <div class="featured-inner">
          <!-- Image -->
          <div class="featured-img-wrap">
            <img
              :src="featuredPost.image"
              :alt="featuredPost.imageAlt"
              class="featured-img"
            />
            <span class="featured-label">FEATURED</span>
          </div>
          <!-- Content -->
          <div class="featured-content">
            <div style="display:flex;align-items:center;gap:10px;margin-bottom:18px;">
              <span class="proj-badge">{{ featuredPost.category }}</span>
              <span style="font-size:0.72rem;color:var(--muted);">{{ featuredPost.date }} · {{ featuredPost.readTime }}</span>
            </div>
            <h3 class="featured-title">{{ featuredPost.title }}</h3>
            <p class="featured-excerpt">{{ featuredPost.excerpt }}</p>
            <div class="featured-footer">
              <div class="author-row">
                <div class="author-avatar">S</div>
                <span style="font-size:0.82rem;color:var(--text);font-weight:500;">Samuel Manikiza</span>
              </div>
              <span class="read-more-link">
                Read more
                <svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
                </svg>
              </span>
            </div>
          </div>
        </div>
      </div>

      <!-- Grid posts -->
      <div class="grid md:grid-cols-3 gap-6">
        <div
          v-for="post in gridPosts"
          :key="post.id"
          class="card blog-card"
        >
          <div class="blog-img-wrap">
            <img :src="post.image" :alt="post.imageAlt" class="blog-img" />
          </div>
          <div style="padding:22px;">
            <div style="display:flex;align-items:center;gap:8px;margin-bottom:12px;">
              <span class="proj-badge">{{ post.category }}</span>
              <span style="font-size:0.7rem;color:var(--muted);">{{ post.date }} · {{ post.readTime }}</span>
            </div>
            <h3 class="blog-title">{{ post.title }}</h3>
            <p class="blog-excerpt">{{ post.excerpt }}</p>
            <div class="blog-footer">
              <div class="author-row">
                <div class="author-avatar small">S</div>
                <span style="font-size:0.75rem;color:var(--muted);">Samuel Manikiza</span>
              </div>
              <span style="font-size:0.72rem;color:var(--blue);font-weight:600;">Read →</span>
            </div>
          </div>
        </div>
      </div>

      <!-- CTA -->
      <div style="text-align:center;margin-top:48px;">
        <a href="#" class="btn-outline">
          View All Articles
          <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
          </svg>
        </a>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import { blogPosts } from '@/data/blog.js'

const featuredPost = computed(() => blogPosts.find(p => p.featured))
const gridPosts    = computed(() => blogPosts.filter(p => !p.featured))
</script>

<style scoped>
.blog-section { padding: 100px 0; background: var(--dark2); }

/* Featured */
.featured-card  { margin-bottom: 28px; overflow: hidden; border-radius: 14px; cursor: pointer; }
.featured-inner { display: grid; grid-template-columns: 1fr 1fr; }

.featured-img-wrap {
  position: relative; overflow: hidden; min-height: 300px;
}
.featured-img {
  width: 100%; height: 100%; object-fit: cover; display: block;
  transition: transform 0.5s;
}
.featured-card:hover .featured-img { transform: scale(1.05); }

.featured-label {
  position: absolute; top: 16px; left: 16px;
  background: var(--blue); color: #fff;
  font-size: 0.65rem; font-weight: 700; letter-spacing: 0.1em;
  padding: 4px 14px; border-radius: 99px;
}

.featured-content {
  padding: 44px 40px; display: flex; flex-direction: column; justify-content: center;
}
.featured-title {
  font-size: 1.4rem; font-weight: 800; color: #fff;
  line-height: 1.3; margin-bottom: 14px;
}
.featured-excerpt {
  font-size: 0.88rem; color: var(--muted); line-height: 1.85; margin-bottom: 28px;
}
.featured-footer {
  display: flex; align-items: center; justify-content: space-between;
}

/* Grid cards */
.blog-card   { overflow: hidden; border-radius: 14px; cursor: pointer; }
.blog-img-wrap { overflow: hidden; height: 195px; }
.blog-img {
  width: 100%; height: 100%; object-fit: cover; display: block;
  transition: transform 0.4s;
}
.blog-card:hover .blog-img { transform: scale(1.07); }

.blog-title   { font-size: 0.97rem; font-weight: 700; color: #fff; line-height: 1.4; margin-bottom: 10px; }
.blog-excerpt { font-size: 0.78rem; color: var(--muted); line-height: 1.7; margin-bottom: 18px; }
.blog-footer  {
  display: flex; align-items: center; justify-content: space-between;
  padding-top: 14px; border-top: 1px solid var(--border);
}

/* Author */
.author-row   { display: flex; align-items: center; gap: 10px; }
.author-avatar {
  width: 34px; height: 34px; border-radius: 50%;
  background: var(--blue); display: flex; align-items: center; justify-content: center;
  font-size: 0.85rem; font-weight: 700; color: #fff; flex-shrink: 0;
}
.author-avatar.small { width: 26px; height: 26px; font-size: 0.7rem; }

.read-more-link {
  font-size: 0.78rem; color: var(--blue); font-weight: 600;
  display: flex; align-items: center; gap: 5px;
}

/* Responsive: stack featured on mobile */
@media (max-width: 767px) {
  .featured-inner { grid-template-columns: 1fr; }
  .featured-img-wrap { min-height: 200px; }
  .featured-content { padding: 28px 24px; }
  .featured-title { font-size: 1.1rem; }
}
</style>
