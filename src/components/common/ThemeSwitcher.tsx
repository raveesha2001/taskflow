import { useEffect, useRef, useState } from 'react';

import {
  Palette,
  Sun,
  Moon,
  Leaf,
  Waves,
  Sunset,
  X,
} from 'lucide-react';

import type { LucideIcon } from 'lucide-react';
import type { Theme } from '../../types/theme';

import { useThemeStore } from '../../store/themeStore';

import '../../styles/theme-switcher.css';

interface ThemeItem {
  id: Theme;
  name: string;
  icon: LucideIcon;
  color: string;
  background: string;
}

// Available workspace themes
const themeOptions: ThemeItem[] = [
  {
    id: 'light',
    name: 'Signature Light',
    icon: Sun,
    color: '#4f46e5',
    background: '#eef2ff',
  },
  {
    id: 'dark',
    name: 'Midnight Dark',
    icon: Moon,
    color: '#6366f1',
    background: '#e0e7ff',
  },
  {
    id: 'forest',
    name: 'Forest Green',
    icon: Leaf,
    color: '#15734f',
    background: '#dcfce7',
  },
  {
    id: 'ocean',
    name: 'Ocean Blue',
    icon: Waves,
    color: '#0369a1',
    background: '#e0f2fe',
  },
  {
    id: 'sand',
    name: 'Warm Sand',
    icon: Sunset,
    color: '#9a4f2e',
    background: '#f4e2d1',
  },
];

export default function ThemeSwitcher() {
  const theme = useThemeStore((state) => state.theme);
  const setTheme = useThemeStore((state) => state.setTheme);

  const [isOpen, setIsOpen] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const selectedTheme = themeOptions.find(
    (option) => option.id === theme,
  );

  // Close popup and restore focus
  function closePanel() {
    setIsOpen(false);
    triggerRef.current?.focus();
  }

  // Handle outside clicks and Escape key
  useEffect(() => {
    if (!isOpen) return;

    function handleOutsideClick(event: PointerEvent) {
      if (
        event.target instanceof Node &&
        !containerRef.current?.contains(event.target)
      ) {
        setIsOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setIsOpen(false);
        triggerRef.current?.focus();
      }
    }

    document.addEventListener(
      'pointerdown',
      handleOutsideClick,
    );

    document.addEventListener(
      'keydown',
      handleKeyDown,
    );

    return () => {
      document.removeEventListener(
        'pointerdown',
        handleOutsideClick,
      );

      document.removeEventListener(
        'keydown',
        handleKeyDown,
      );
    };
  }, [isOpen]);

  return (
    <div
      className="theme-switcher"
      ref={containerRef}
    >
      {/* Appearance trigger */}
      <button
        ref={triggerRef}
        type="button"
        className={`theme-trigger ${isOpen ? 'is-active' : ''}`}
        aria-label="Change appearance"
        aria-expanded={isOpen}
        aria-controls={isOpen ? 'theme-panel' : undefined}
        title="Change appearance"
        onClick={() => setIsOpen((previous) => !previous)}
      >
        <Palette size={21} aria-hidden="true" />
      </button>

      {isOpen && (
        <section
          id="theme-panel"
          className="theme-panel"
          aria-labelledby="theme-panel-title"
        >
          {/* Compact popup heading */}
          <div className="theme-panel-heading">
            <h2 id="theme-panel-title">
              Appearance
            </h2>

            <button
              type="button"
              className="theme-close"
              aria-label="Close appearance panel"
              onClick={closePanel}
            >
              <X size={16} aria-hidden="true" />
            </button>
          </div>

          {/* Theme icon buttons */}
          <div
            className="theme-options"
            role="group"
            aria-label="Workspace themes"
          >
            {themeOptions.map((option) => {
              const Icon = option.icon;
              const isSelected = theme === option.id;

              return (
                <button
                  key={option.id}
                  type="button"
                  className={`theme-option ${
                    isSelected ? 'selected' : ''
                  }`}
                  aria-label={option.name}
                  aria-pressed={isSelected}
                  title={option.name}
                  style={{
                    color: option.color,
                    backgroundColor: isSelected
                      ? option.background
                      : undefined,
                    borderColor: isSelected
                      ? option.color
                      : undefined,
                  }}
                  onClick={() => setTheme(option.id)}
                >
                  <Icon
                    size={23}
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>

          {/* Current theme name */}
          <p
            className="theme-current-name"
            aria-live="polite"
          >
            {selectedTheme?.name}
          </p>
        </section>
      )}
    </div>
  );
}