import { useEffect, useState } from 'react';
import {
  Blocks,
  ChevronDown,
  ChevronRight,
  FileCode2,
  FilePlus2,
  Files,
  Folder,
  FolderOpen,
  FolderPlus,
  GitBranch,
  Play,
  RotateCw,
  Search,
  Settings,
  X,
} from 'lucide-react';
import { explorerTree, workspaceFiles } from '../data/workspaceFiles';
import { profile } from '../data/profile';

const TYPING_INTERVAL_MS = 22;
const PAUSE_AFTER_DONE_MS = 2400;

function getReducedMotionPreference() {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

const JS_KEYWORDS = new Set([
  'import',
  'from',
  'export',
  'default',
  'function',
  'const',
  'let',
  'return',
]);

function tokenizeLine(line, syntax) {
  const trimmed = line.trimStart();
  if (syntax === 'js' && trimmed.startsWith('//')) {
    return [{ type: 'comment', value: line }];
  }

  const tokens = [];
  const pattern =
    syntax === 'html'
      ? /(<\/?[a-zA-Z0-9!-]+|\s+|>|"[^"]*(?:"|$)|[a-zA-Z-]+(?==)|[^<>"\s]+)/g
      : /("[^"]*(?:"|$)|'[^']*(?:'|$)|`[^`]*(?:`|$)|\b[A-Za-z_][A-Za-z0-9_-]*\b|[{}[\]().,:;=<>/+\-*&|!]+|\s+)/g;

  let match;
  while ((match = pattern.exec(line)) !== null) {
    const value = match[0];

    if (/^\s+$/.test(value)) {
      tokens.push({ type: 'plain', value });
      continue;
    }

    if (value.startsWith('"') || value.startsWith("'") || value.startsWith('`')) {
      if (syntax === 'json' && line.slice(match.index + value.length).trimStart().startsWith(':')) {
        tokens.push({ type: 'property', value });
      } else {
        tokens.push({ type: 'string', value });
      }
      continue;
    }

    if (syntax === 'html') {
      if (value.startsWith('</') || value.startsWith('<!') || value.startsWith('<')) {
        tokens.push({ type: 'tag', value });
      } else if (value === '>') {
        tokens.push({ type: 'tag', value });
      } else if (line.slice(match.index + value.length).startsWith('=')) {
        tokens.push({ type: 'property', value });
      } else {
        tokens.push({ type: 'plain', value });
      }
      continue;
    }

    if (syntax === 'css') {
      if (value.startsWith('--') || line.slice(match.index + value.length).trimStart().startsWith(':')) {
        tokens.push({ type: 'property', value });
      } else if (value.startsWith('#') || /^[0-9]+(px|rem|em|deg|%)?$/.test(value)) {
        tokens.push({ type: 'string', value });
      } else if (/^[.:]/.test(value)) {
        tokens.push({ type: 'tag', value });
      } else {
        tokens.push({ type: 'plain', value });
      }
      continue;
    }

    if (JS_KEYWORDS.has(value)) {
      tokens.push({ type: 'keyword', value });
    } else if (/^[A-Z][A-Za-z0-9]*$/.test(value)) {
      tokens.push({ type: 'tag', value });
    } else if (line.slice(match.index + value.length).trimStart().startsWith(':')) {
      tokens.push({ type: 'property', value });
    } else if (/^[{}[\]().,:;=<>/+\-*&|!]+$/.test(value)) {
      tokens.push({ type: 'punct', value });
    } else {
      tokens.push({ type: 'plain', value });
    }
  }

  return tokens;
}

export default function CodeWorkspace() {
  const [activeFileId, setActiveFileId] = useState('src/App.jsx');
  const [openTabs, setOpenTabs] = useState(['src/App.jsx', 'src/App.css', 'package.json']);
  const [expandedFolders, setExpandedFolders] = useState({
    Portfolio: true,
    dist: false,
    'dist/assets': false,
    'dist/projects': false,
    node_modules: false,
    public: true,
    'public/projects': false,
    src: true,
    'src/components': false,
    'src/data': false,
  });

  const activeFile = workspaceFiles[activeFileId] || workspaceFiles['src/App.jsx'];
  const fullLines = activeFile.code.split('\n');
  const totalChars = activeFile.code.length;

  const [typingState, setTypingState] = useState(() => ({
    fileId: 'src/App.jsx',
    count: getReducedMotionPreference() ? workspaceFiles['src/App.jsx'].code.length : 0,
  }));

  const typedChars =
    typingState.fileId === activeFile.id
      ? Math.min(typingState.count, totalChars)
      : getReducedMotionPreference()
        ? totalChars
        : 0;

  useEffect(() => {
    if (getReducedMotionPreference()) return undefined;

    let timerId = 0;
    const isComplete = typingState.fileId === activeFile.id && typingState.count >= totalChars;

    if (isComplete) {
      timerId = window.setTimeout(() => {
        setTypingState({ fileId: activeFile.id, count: 0 });
      }, PAUSE_AFTER_DONE_MS);
    } else {
      timerId = window.setTimeout(() => {
        setTypingState((prev) => {
          const baseCount = prev.fileId === activeFile.id ? prev.count : 0;
          return {
            fileId: activeFile.id,
            count: Math.min(baseCount + 1, totalChars),
          };
        });
      }, TYPING_INTERVAL_MS);
    }

    return () => {
      if (timerId) window.clearTimeout(timerId);
    };
  }, [activeFile.id, totalChars, typingState]);

  const typedText = activeFile.code.slice(0, typedChars);
  const typedLines = typedText.split('\n');
  const cursorLine = typedLines.length;
  const cursorCol = typedLines[typedLines.length - 1].length + 1;
  const isTyping = typedChars < totalChars;

  const handleSelectFile = (fileId) => {
    setActiveFileId(fileId);
    setOpenTabs((prev) => (prev.includes(fileId) ? prev : [...prev, fileId]));
  };

  const handleCloseTab = (event, fileId) => {
    event.stopPropagation();
    if (openTabs.length === 1) return;
    const nextTabs = openTabs.filter((id) => id !== fileId);
    setOpenTabs(nextTabs);
    if (activeFileId === fileId) {
      setActiveFileId(nextTabs[nextTabs.length - 1]);
    }
  };

  const toggleFolder = (folderId) => {
    setExpandedFolders((prev) => ({ ...prev, [folderId]: !prev[folderId] }));
  };

  const collapseAll = () => {
    setExpandedFolders((prev) => ({
      ...prev,
      dist: false,
      'dist/assets': false,
      'dist/projects': false,
      node_modules: false,
      public: false,
      'public/projects': false,
      src: false,
      'src/components': false,
      'src/data': false,
    }));
  };

  const renderTreeNodes = (nodes, depth = 0) =>
    nodes.map((node) => {
      if (node.type === 'folder') {
        const isOpen = Boolean(expandedFolders[node.id]);
        return (
          <li key={node.id}>
            <button
              type="button"
              className="ide-tree__item ide-tree__item--folder"
              style={{ '--depth': depth }}
              onClick={() => toggleFolder(node.id)}
              aria-expanded={isOpen}
            >
              {isOpen ? (
                <ChevronDown size={13} className="ide-tree__chevron" aria-hidden="true" />
              ) : (
                <ChevronRight size={13} className="ide-tree__chevron" aria-hidden="true" />
              )}
              {isOpen ? (
                <FolderOpen size={14} className="ide-tree__folder-icon" aria-hidden="true" />
              ) : (
                <Folder size={14} className="ide-tree__folder-icon" aria-hidden="true" />
              )}
              <span className="ide-tree__filename">{node.name}</span>
            </button>
            {isOpen && node.children && (
              <ul className="ide-tree__group">{renderTreeNodes(node.children, depth + 1)}</ul>
            )}
          </li>
        );
      }

      const isActive = activeFileId === node.id;
      return (
        <li key={node.id}>
          <button
            type="button"
            className={`ide-tree__item ide-tree__item--file ${isActive ? 'is-active' : ''}`}
            style={{ '--depth': depth }}
            onClick={() => handleSelectFile(node.id)}
            aria-current={isActive ? 'true' : undefined}
          >
            <FileCode2 size={13} className="ide-tree__file-icon" aria-hidden="true" />
            <span className="ide-tree__filename">{node.name}</span>
            <span className={`ide-badge ide-badge--${node.badge.toLowerCase()}`}>
              {node.badge}
            </span>
          </button>
        </li>
      );
    });

  return (
    <div className="ide-shell" aria-label="Interactive developer workspace preview">
      <div className="ide-titlebar">
        <div className="ide-traffic" aria-hidden="true">
          <span className="ide-traffic__dot ide-traffic__dot--coral" />
          <span className="ide-traffic__dot ide-traffic__dot--gold" />
          <span className="ide-traffic__dot ide-traffic__dot--blue" />
        </div>
        <div className="ide-titlebar__title">
          Portfolio — <span>{activeFile.name}</span>
        </div>
        <div className="ide-titlebar__meta">
          <span className="ide-live-pill">
            <span className="ide-live-dot" aria-hidden="true" />
            <span>{isTyping ? 'Typing' : 'Running'}</span>
          </span>
          <div className="ide-titlebar__lang">{activeFile.language}</div>
        </div>
      </div>

      <div className="ide-mobile-files" role="tablist" aria-label="Workspace files">
        {['src/App.jsx', 'src/App.css', 'src/data/projects.js', 'index.html', 'package.json'].map(
          (fileId) => {
            const file = workspaceFiles[fileId];
            if (!file) return null;
            const isActive = file.id === activeFileId;
            return (
              <button
                key={file.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`ide-mobile-files__pill ${isActive ? 'is-active' : ''}`}
                onClick={() => handleSelectFile(file.id)}
              >
                <span>{file.name}</span>
                <span className={`ide-badge ide-badge--${file.badge.toLowerCase()}`}>
                  {file.badge}
                </span>
              </button>
            );
          }
        )}
      </div>

      <div className="ide-body">
        {/* Far-Left VS Code Activity Bar */}
        <div className="ide-activity" aria-hidden="true">
          <div className="ide-activity__top">
            <span className="ide-activity__btn is-active" title="Explorer">
              <Files size={17} />
            </span>
            <span className="ide-activity__btn" title="Search">
              <Search size={17} />
            </span>
            <span className="ide-activity__btn" title="Source Control">
              <GitBranch size={17} />
            </span>
            <span className="ide-activity__btn" title="Run and Debug">
              <Play size={17} />
            </span>
            <span className="ide-activity__btn" title="Extensions">
              <Blocks size={17} />
            </span>
          </div>
          <div className="ide-activity__bottom">
            <img
              src={profile.profileImage}
              alt=""
              className="ide-activity__avatar"
              width="22"
              height="22"
            />
            <span className="ide-activity__btn" title="Settings">
              <Settings size={17} />
            </span>
          </div>
        </div>

        {/* Left Explorer Sidebar */}
        <aside className="ide-explorer" aria-label="Project explorer">
          <div className="ide-explorer__header">
            <span>Explorer</span>
            <div className="ide-explorer__actions" aria-hidden="true">
              <FilePlus2 size={12} />
              <FolderPlus size={12} />
              <RotateCw size={12} />
              <button
                type="button"
                className="ide-explorer__collapse"
                onClick={collapseAll}
                title="Collapse Folders"
                aria-label="Collapse all folders"
              >
                <ChevronRight size={12} />
              </button>
            </div>
          </div>

          <div className="ide-explorer__scroll">
            <button
              type="button"
              className="ide-tree__item ide-tree__item--root"
              onClick={() => toggleFolder('Portfolio')}
              aria-expanded={expandedFolders.Portfolio}
            >
              {expandedFolders.Portfolio ? (
                <ChevronDown size={13} className="ide-tree__chevron" aria-hidden="true" />
              ) : (
                <ChevronRight size={13} className="ide-tree__chevron" aria-hidden="true" />
              )}
              <span>PORTFOLIO</span>
            </button>
            {expandedFolders.Portfolio && (
              <ul className="ide-tree__group">{renderTreeNodes(explorerTree, 1)}</ul>
            )}
          </div>

          <div className="ide-explorer__footer" aria-hidden="true">
            <div className="ide-explorer__section">
              <ChevronRight size={12} />
              <span>Outline</span>
            </div>
            <div className="ide-explorer__section">
              <ChevronRight size={12} />
              <span>Timeline</span>
            </div>
          </div>
        </aside>

        {/* Main Editor Area */}
        <div className="ide-editor">
          <div className="ide-tabs" role="tablist" aria-label="Open editor tabs">
            {openTabs.map((tabId) => {
              const tabFile = workspaceFiles[tabId];
              if (!tabFile) return null;
              const isActive = tabId === activeFileId;
              return (
                <div
                  key={tabId}
                  role="tab"
                  aria-selected={isActive}
                  tabIndex={0}
                  className={`ide-tab ${isActive ? 'is-active' : ''}`}
                  onClick={() => setActiveFileId(tabId)}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' || event.key === ' ') {
                      event.preventDefault();
                      setActiveFileId(tabId);
                    }
                  }}
                >
                  <span className={`ide-badge ide-badge--${tabFile.badge.toLowerCase()}`}>
                    {tabFile.badge}
                  </span>
                  <span className="ide-tab__name">{tabFile.name}</span>
                  {openTabs.length > 1 && (
                    <button
                      type="button"
                      className="ide-tab__close"
                      aria-label={`Close ${tabFile.name}`}
                      onClick={(event) => handleCloseTab(event, tabId)}
                    >
                      <X size={12} aria-hidden="true" />
                    </button>
                  )}
                </div>
              );
            })}
          </div>

          <div className="ide-breadcrumb">{activeFile.path}</div>

          <div className="ide-code-scroll">
            <pre className="ide-code">
              <code>
                {fullLines.map((_, idx) => {
                  const lineNumber = idx + 1;
                  const visibleLine = typedLines[idx] ?? '';
                  const isActiveLine = lineNumber === cursorLine;
                  const tokens =
                    visibleLine.length > 0 ? tokenizeLine(visibleLine, activeFile.syntax) : [];
                  return (
                    <span
                      key={lineNumber}
                      className={`ide-line ${isActiveLine ? 'is-active-line' : ''}`}
                    >
                      <span className="ide-line__num" aria-hidden="true">
                        {lineNumber}
                      </span>
                      <span className="ide-line__content">
                        {tokens.length > 0 ? (
                          tokens.map((token, tokenIdx) => (
                            <span key={tokenIdx} className={`tok--${token.type}`}>
                              {token.value}
                            </span>
                          ))
                        ) : (
                          !isActiveLine && <span>&nbsp;</span>
                        )}
                        {isActiveLine && <span className="ide-cursor" aria-hidden="true" />}
                      </span>
                    </span>
                  );
                })}
              </code>
            </pre>
          </div>
        </div>
      </div>

      <div className="ide-statusbar">
        <div className="ide-statusbar__left">
          <span className="ide-statusbar__item ide-statusbar__branch">
            <GitBranch size={12} aria-hidden="true" />
            <span>main</span>
          </span>
          <span className="ide-statusbar__item ide-statusbar__running">
            <span className="ide-live-dot" aria-hidden="true" />
            <span>dev server running</span>
          </span>
        </div>
        <div className="ide-statusbar__right">
          <span className="ide-statusbar__item">
            Ln {cursorLine}, Col {cursorCol}
          </span>
          <span className="ide-statusbar__item">UTF-8</span>
          <span className="ide-statusbar__item ide-statusbar__lang">{activeFile.language}</span>
        </div>
      </div>
    </div>
  );
}
