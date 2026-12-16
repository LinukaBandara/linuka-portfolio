# Linuka Bandara · Full-stack developer

[View my portfolio](https://www.linukabandara.me/) · [GitHub](https://github.com/LinukaBandara) · [LinkedIn](https://www.linkedin.com/in/linukabandara/)

My portfolio brings together application previews, engineering decisions and links to working software. The interface uses React, TypeScript, TanStack Router and Vite.

## Selected work

| Project | What to look for | Source |
| --- | --- | --- |
| [DispatchArc](https://dispatch-arc-eight.vercel.app/) | Job scheduling, invoice state and concurrent payments | [C# and ASP.NET Core](https://github.com/LinukaBandara/DispatchArc) |
| [BGS AgriStock](https://bgs-agri-stock.vercel.app/) | Stock updates and balance previews for warehouse staff | [React, Express and MySQL](https://github.com/LinukaBandara/BGS-AgriStock) |
| [Suranga Gems](https://surangagems.com/) | Responsive navigation and image delivery for a client site | [React and CSS](https://github.com/LinukaBandara/suranga-gems) |

## Code map

Start with the [homepage](src/routes/index.tsx), [project data](src/data/projects.ts) or [project components](src/sections/projects.tsx). The [skills data](src/data/skills.ts) is maintained separately.

## Development

```sh
npm ci
npm run dev
```

The development server defaults to port 8080. Check types with `npm run typecheck`. For a build without database migrations, use `npm run build:dev`. The production build also runs the migration script, so check database configuration before running it.
