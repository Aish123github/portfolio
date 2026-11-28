import type { SVGProps } from "react";
import {
  Binary,
  Blocks,
  Cloud,
  Code2,
  Cpu,
  Database,
  Globe,
  Network,
  ServerCog,
  Terminal,
} from "lucide-react";
import { GitHubIcon } from "@/components/icons/BrandIcons";

export type TechIconKey =
  | "html"
  | "css"
  | "javascript"
  | "typescript"
  | "react"
  | "nextjs"
  | "tailwind"
  | "nodejs"
  | "express"
  | "rest"
  | "mongodb"
  | "sql"
  | "cpp"
  | "python"
  | "dsa"
  | "oop"
  | "dbms"
  | "os"
  | "networks"
  | "git"
  | "github"
  | "vscode"
  | "postman"
  | "mongodb-atlas"
  | "mailtrap"
  | "code"
  | "cloud"
  | "terminal";

function HtmlIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M4 3h16l-1.5 15.5L12 21l-6.5-2.5L4 3Z" />
      <path d="M8.5 8h7l-.3 3H9l.3 3.2L12 15l2.7-.8.2-1.7" />
    </svg>
  );
}

function CssIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M4 3h16l-1.5 15.5L12 21l-6.5-2.5L4 3Z" />
      <path d="M8.2 8h7.6l-.5 5.8L12 15.2l-3.3-1.4-.1-1.5" />
    </svg>
  );
}

function JavaScriptIcon({
  colored = false,
  ...props
}: SVGProps<SVGSVGElement> & { colored?: boolean }) {
  if (colored) {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
        <rect x="2.5" y="2.5" width="19" height="19" rx="3.5" fill="#F7DF1E" />
        <path
          d="M11 10.5v5a1.5 1.5 0 0 1-3 0M17 11.4c0-.8-.7-1.2-1.6-1.2-.9 0-1.5.5-1.5 1.2 0 .8.6 1.1 1.6 1.4 1 .3 1.6.7 1.6 1.6 0 .9-.7 1.4-1.7 1.4-1 0-1.6-.4-1.8-1.1"
          fill="none"
          stroke="#17171D"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <path d="M10.5 10.5v5a1.5 1.5 0 0 1-3 0" />
      <path d="M16.5 11.2c0-.8-.7-1.2-1.6-1.2-.9 0-1.5.5-1.5 1.2 0 .8.6 1.1 1.6 1.4 1 .3 1.6.7 1.6 1.6 0 .9-.7 1.4-1.7 1.4-1 0-1.6-.4-1.8-1.1" />
    </svg>
  );
}

function TypeScriptIcon({
  colored = false,
  ...props
}: SVGProps<SVGSVGElement> & { colored?: boolean }) {
  if (colored) {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
        <rect x="2.5" y="2.5" width="19" height="19" rx="3.5" fill="#3178C6" />
        <path
          d="M7.2 10.7h4.6M9.5 10.7v5.8M17 11.3c0-.7-.6-1.1-1.4-1.1-.9 0-1.5.5-1.5 1.1 0 .8.6 1.1 1.5 1.3.9.3 1.5.6 1.5 1.5 0 .8-.7 1.4-1.6 1.4-.9 0-1.5-.4-1.7-1"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <path d="M7.5 10.5h4.5M9.75 10.5v6" />
      <path d="M16.8 11.2c0-.7-.6-1.1-1.4-1.1-.9 0-1.5.5-1.5 1.1 0 .8.6 1.1 1.5 1.3.9.3 1.5.6 1.5 1.5 0 .8-.7 1.4-1.6 1.4-.9 0-1.5-.4-1.7-1" />
    </svg>
  );
}

function ReactIcon({
  colored = false,
  ...props
}: SVGProps<SVGSVGElement> & { colored?: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke={colored ? "#61DAFB" : "currentColor"}
      strokeWidth="1.5"
      aria-hidden="true"
      {...props}
    >
      <circle cx="12" cy="12" r="1.7" fill={colored ? "#61DAFB" : "currentColor"} stroke="none" />
      <ellipse cx="12" cy="12" rx="9" ry="3.6" />
      <ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(60 12 12)" />
      <ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(120 12 12)" />
    </svg>
  );
}

function NextJsIcon({
  colored = false,
  ...props
}: SVGProps<SVGSVGElement> & { colored?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <circle
        cx="12"
        cy="12"
        r="9"
        fill={colored ? "#17171D" : "none"}
        stroke={colored ? "#E8E6ED" : "currentColor"}
      />
      <path d="M9 15.5v-7l6.8 9" stroke={colored ? "#FFFFFF" : "currentColor"} />
      <path d="M15 8.5v4" stroke={colored ? "#FFFFFF" : "currentColor"} />
    </svg>
  );
}

function TailwindIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M7 10.5c1-2.5 2.5-3.5 4.5-3.5 2.5 0 3 2 4.5 2.3 1 .2 2-.2 3-1.3-1 2.5-2.5 3.5-4.5 3.5-2.5 0-3-2-4.5-2.3-1-.2-2 .2-3 1.3Z" />
      <path d="M4 16c1-2.5 2.5-3.5 4.5-3.5 2.5 0 3 2 4.5 2.3 1 .2 2-.2 3-1.3-1 2.5-2.5 3.5-4.5 3.5-2.5 0-3-2-4.5-2.3-1-.2-2 .2-3 1.3Z" />
    </svg>
  );
}

function NodeJsIcon({
  colored = false,
  ...props
}: SVGProps<SVGSVGElement> & { colored?: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke={colored ? "#68A063" : "currentColor"}
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path
        d="M12 2.8 19.8 7.3v9.4L12 21.2l-7.8-4.5V7.3L12 2.8Z"
        fill={colored ? "rgba(104, 160, 99, 0.14)" : "none"}
      />
      <path d="M9.5 15V9l5 6V9" />
    </svg>
  );
}

function ExpressIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M4 15.5V8.5h5.5M4 12h4.2M4 15.5h5.5" />
      <path d="m13 10 6 5.5M19 10l-6 5.5" />
    </svg>
  );
}

function MongoDbIcon({
  colored = false,
  ...props
}: SVGProps<SVGSVGElement> & { colored?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path
        d="M12 3c3.8 3.6 5.2 6.8 5.2 10.1 0 3.2-2.2 5.4-5.2 6.9-3-1.5-5.2-3.7-5.2-6.9C6.8 9.8 8.2 6.6 12 3Z"
        fill={colored ? "rgba(71, 162, 72, 0.25)" : "none"}
        stroke={colored ? "#47A248" : "currentColor"}
      />
      <path d="M12 9v12" stroke={colored ? "#6FCF70" : "currentColor"} />
    </svg>
  );
}

function CppIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M10 8.5a4.5 4.5 0 1 0 0 7" />
      <path d="M14 10.5v3M12.5 12h3M18.5 10.5v3M17 12h3" />
    </svg>
  );
}

function MongoAtlasIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M6.5 18.5h10.8a3.7 3.7 0 0 0 .7-7.3 5.2 5.2 0 0 0-10-1.4A4 4 0 0 0 6.5 18.5Z" />
      <path d="M12 10.2c1.6 1.5 2.2 2.8 2.2 4.1 0 1.2-.9 2-2.2 2.6-1.3-.6-2.2-1.4-2.2-2.6 0-1.3.6-2.6 2.2-4.1Z" />
    </svg>
  );
}

function MailtrapIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <path d="m3.5 7.5 8.5 5.8 8.5-5.8" />
    </svg>
  );
}

function PythonIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M12 3.5c-2.8 0-4 1.1-4 2.8v2h4.5v1H6.8C4.8 9.3 3.5 10.6 3.5 13c0 2.4 1.3 3.7 3.3 3.7H8v-2.2c0-1.5 1.1-2.6 2.8-2.6h4.4c1.5 0 2.8-1 2.8-2.6V6.3c0-1.7-1.4-2.8-6-2.8Z" />
      <path d="M12 20.5c2.8 0 4-1.1 4-2.8v-2h-4.5v-1h5.7c2 0 3.3-1.3 3.3-3.7 0-2.4-1.3-3.7-3.3-3.7H16v2.2c0 1.5-1.1 2.6-2.8 2.6H8.8c-1.5 0-2.8 1-2.8 2.6v3c0 1.7 1.4 2.8 6 2.8Z" />
    </svg>
  );
}

function GitIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <circle cx="7" cy="6" r="2" />
      <circle cx="7" cy="18" r="2" />
      <circle cx="17" cy="10" r="2" />
      <path d="M7 8v8M9 6.5c3.5.5 6 1.5 6.8 2.2" />
    </svg>
  );
}

function VsCodeIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="m16.5 3.5 4 2v13l-4 2-9-8.5-3.5 2.7L2.5 13.5 5.2 12 2.5 10.5 4 9.3l3.5 2.7 9-8.5Z" />
      <path d="M16.5 7.5v9" />
    </svg>
  );
}

function PostmanIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="m9.5 14.5 5-5M11.5 9.5h3v3" />
    </svg>
  );
}

export function TechIcon({
  name,
  className = "h-5 w-5",
  colored = false,
}: {
  name: TechIconKey;
  className?: string;
  colored?: boolean;
}) {
  switch (name) {
    case "html":
      return <HtmlIcon className={className} />;
    case "css":
      return <CssIcon className={className} />;
    case "javascript":
      return <JavaScriptIcon className={className} colored={colored} />;
    case "typescript":
      return <TypeScriptIcon className={className} colored={colored} />;
    case "react":
      return <ReactIcon className={className} colored={colored} />;
    case "nextjs":
      return <NextJsIcon className={className} colored={colored} />;
    case "tailwind":
      return <TailwindIcon className={className} />;
    case "nodejs":
      return <NodeJsIcon className={className} colored={colored} />;
    case "express":
      return <ExpressIcon className={className} />;
    case "rest":
      return <Globe className={className} aria-hidden="true" />;
    case "mongodb":
      return <MongoDbIcon className={className} colored={colored} />;
    case "sql":
      return <Database className={className} aria-hidden="true" />;
    case "cpp":
      return <CppIcon className={className} />;
    case "python":
      return <PythonIcon className={className} />;
    case "dsa":
      return <Binary className={className} aria-hidden="true" />;
    case "oop":
      return <Blocks className={className} aria-hidden="true" />;
    case "dbms":
      return <ServerCog className={className} aria-hidden="true" />;
    case "os":
      return <Cpu className={className} aria-hidden="true" />;
    case "networks":
      return <Network className={className} aria-hidden="true" />;
    case "git":
      return <GitIcon className={className} />;
    case "github":
      return <GitHubIcon className={className} />;
    case "vscode":
      return <VsCodeIcon className={className} />;
    case "postman":
      return <PostmanIcon className={className} />;
    case "mongodb-atlas":
      return <MongoAtlasIcon className={className} />;
    case "mailtrap":
      return <MailtrapIcon className={className} />;
    case "cloud":
      return <Cloud className={className} aria-hidden="true" />;
    case "terminal":
      return <Terminal className={className} aria-hidden="true" />;
    case "code":
    default:
      return <Code2 className={className} aria-hidden="true" />;
  }
}
