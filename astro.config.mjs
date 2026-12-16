// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import { readFileSync } from 'node:fs';

const section = (label, directory) => ({ label, items: [{ autogenerate: { directory } }] });

export default defineConfig({
	// GitHub Actions sets the owner; locally it falls back to a placeholder.
	site: `https://${(process.env.GITHUB_REPOSITORY_OWNER ?? 'username').toLowerCase()}.github.io`,
	// Must match the repository name (project page: <owner>.github.io/learn-linux).
	base: '/learn-linux',
	integrations: [
		starlight({
			title: 'Learn Linux',
			description: "Learn the Linux terminal: file navigation, grep, pipes, permissions, processes, Bash scripts, and how to read a dangerous command before you approve it for an AI agent.",
			defaultLocale: 'root',
			locales: { root: { label: 'English', lang: 'en' } },
			lastUpdated: false,
			editLink: { baseUrl: 'https://github.com/ko-learn/learn-linux/edit/main/' },
			customCss: ['./src/styles/fonts.css', './src/styles/custom.css'],
			components: { Footer: './src/components/Footer.astro', ThemeSelect: './src/components/ThemeSelect.astro' },
			head: [{ tag: 'meta', attrs: { name: 'theme-color', content: 'hsl(85 70% 48%)' } }, { tag: 'meta', attrs: { property: 'og:image', content: 'https://ko-learn.github.io/learn-linux/og.png' } }, { tag: 'meta', attrs: { name: 'twitter:image', content: 'https://ko-learn.github.io/learn-linux/og.png' } }, { tag: 'script', content: "(function(){try{var f=localStorage.getItem('reading-font');if(f==='inter'||f==='plex'||f==='serif')document.documentElement.dataset.font=f;}catch(e){}})();" }, { tag: 'script', content: readFileSync(new URL('./src/progress.js', import.meta.url), 'utf8') }],
			sidebar: [
				section('Getting started', 'getting-started'),
				section('Text', 'text'),
				section('Pipes and Variables', 'pipes'),
				section('System', 'system'),
				section('Scripting', 'scripting'),
				section('Safety', 'safety'),
			],
		}),
	],
});
