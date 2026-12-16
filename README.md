# Learn Linux

An English-language website: The terminal and the shell. Each chapter provides a concise explanation, small runnable examples together with their expected output, and a summary.

Built with [Astro](https://astro.build) and [Starlight](https://starlight.astro.build). The site is published at https://ko-learn.github.io/learn-linux/.

## Running locally

```bash
npm install
npm run dev             # http://localhost:4321/learn-linux/
npm run build           # output in dist/
npm run preview
npm run lint            # checks the lessons (structure, length, register, links)
npm run check:examples  # runs the examples in the lessons and compares their output
```

`check:examples` requires Node.js 22.13 or later and Bash.

## Content structure

The lessons are located in `src/content/docs/`, with one folder per section:

| Folder | Topics |
|---|---|
| `getting-started/` | The Shell and the Working Directory, Managing Files and Folders, Command History and Aliases |
| `text/` | Reading File Contents, Searching with grep and find, Changing Text with sed and awk, Sorting and Counting with sort, uniq, and cut |
| `pipes/` | Pipes and Redirects, Variables and the Environment, xargs and Command Substitution |
| `system/` | File Permissions, Processes and Exit Codes, Checking Disk Space with df and du, Scheduling Tasks with cron |
| `scripting/` | Your First Shell Script, Scripts That Hold Up, Functions and Arrays in Bash |
| `safety/` | Reading Dangerous Commands, Working Safely with an Agent in the Terminal, Backups Before Changing Things |

The order of chapters in the sidebar is controlled by `sidebar.order` in each file's frontmatter.

## Deploying to GitHub Pages

1. Push this repository to GitHub under the name **`learn-linux`**. The name must match `base` in `astro.config.mjs`.
2. In the repository settings, go to **Settings > Pages > Build and deployment** and set **Source** to **GitHub Actions**.
3. Every push to the `main` branch runs `.github/workflows/deploy.yml`, and the site is published at `https://ko-learn.github.io/learn-linux/`.
