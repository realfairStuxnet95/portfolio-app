<template>
    <nav id="main-nav">
        <div class="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
            <a
                href="#home"
                style="
                    font-family:'Outfit',sans-serif;font-weight:800;font-size:1.15rem;color:#fff;text-decoration:none;
                "
            >
                SMS<span style="color: var(--blue)">.</span>dev
            </a>
            <div class="hidden md:flex items-center gap-8">
                <a href="#about" class="nav-link">About</a>
                <a href="#skills" class="nav-link">Skills</a>
                <a href="#experience" class="nav-link">Experience</a>
                <a href="#projects" class="nav-link">Projects</a>
                <a href="#blog" class="nav-link">Blog</a>
                <a href="#contact" class="nav-link">Contact</a>
            </div>
            <a
                href="mailto:manikizasugirasamuel@gmail.com"
                class="hidden md:inline-flex btn-primary"
                style="padding: 9px 22px; font-size: 0.8rem"
                >Hire Me</a
            >
            <button
                id="menu-btn"
                onclick="toggleMenu()"
                class="md:hidden"
                style="
                    color: var(--blue);
                    background: rgba(30, 144, 255, 0.08);
                    border: 1px solid rgba(30, 144, 255, 0.2);
                    border-radius: 8px;
                    cursor: pointer;
                    padding: 7px 9px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                "
            >
                <svg
                    id="icon-open"
                    width="22"
                    height="22"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    viewBox="0 0 24 24"
                >
                    <path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
                <svg
                    id="icon-close"
                    width="22"
                    height="22"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    viewBox="0 0 24 24"
                    style="display: none"
                >
                    <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
            </button>
        </div>
        <div id="mobile-menu" style="background: var(--dark2); border-top: 1px solid var(--border)">
            <div class="max-w-6xl mx-auto px-6 pb-5 pt-2">
                <a href="#about" class="nav-link" onclick="closeMenu()">About</a>
                <a href="#skills" class="nav-link" onclick="closeMenu()">Skills</a>
                <a href="#experience" class="nav-link" onclick="closeMenu()">Experience</a>
                <a href="#projects" class="nav-link" onclick="closeMenu()">Projects</a>
                <a href="#blog" class="nav-link" onclick="closeMenu()">Blog</a>
                <a href="#contact" class="nav-link" onclick="closeMenu()">Contact</a>
                <a
                    href="mailto:manikizasugirasamuel@gmail.com"
                    class="btn-primary"
                    style="margin-top: 16px; width: 100%; justify-content: center; font-size: 0.88rem"
                    >Hire Me</a
                >
            </div>
        </div>
    </nav>
</template>
