import { useEffect, useRef, useState } from 'react';
import { Palette, Check, X } from 'lucide-react';

import { useThemeStore } from '../../store/themeStore';
import type { ThemeOption } from '../../types/theme';

import '../../styles/theme-switcher.css';

// Available workspace themes
const themeOptions: ThemeOption[] = [
  {
    id: 'light',
    name: 'Signature Light',
    description: 'Clean and minimal',
    colors: ['#0f172a', '#4f46e5', '#f8fafc'],
  },
  {
    id: 'dark',
    name: 'Midnight Dark',
    description: 'Modern dark workspace',
    colors: ['#080d18', '#a5b4fc', '#0f172a'],
  },
  {
    id: 'forest',
    name: 'Forest Green',
    description: 'Natural and calming',
    colors: ['#12372b', '#15734f', '#edf5ef'],
  },
  {
    id: 'ocean',
    name: 'Ocean Blue',
    description: 'Fresh and focused',
    colors: ['#102f49', '#0369a1', '#edf5fa'],
  },
  {
    id: 'sand',
    name: 'Warm Sand',
    description: 'Soft and elegant',
    colors: ['#392c25', '#9a4f2e', '#f6f0e7'],
  },
];

export default function ThemeSwitcher() {
  const theme = useThemeStore((state) => state.theme);
  const setTheme = useThemeStore((state) => state.setTheme);

  const [isOpen, setIsOpen] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  // Close the panel and restore keyboard focus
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
      {/* Appearance button */}
      <button
        ref={triggerRef}
        type="button"
        className="theme-trigger"
        aria-label="Change appearance"
        aria-expanded={isOpen}
        aria-controls="theme-panel"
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
          <div className="theme-panel-heading">
            <div>
              <h2 id="theme-panel-title">
                Appearance
              </h2>

              <p>Personalise your workspace</p>
            </div>

            <button
              type="button"
              className="theme-close"
              aria-label="Close appearance panel"
              onClick={closePanel}
            >
              <X size={19} aria-hidden="true" />
            </button>
          </div>

          {/* Theme selection options */}
          <div
            className="theme-options"
            role="group"
            aria-label="Workspace themes"
          >
            {themeOptions.map((option) => (
              <button
                key={option.id}
                type="button"
                className={`theme-option ${
                  theme === option.id ? 'selected' : ''
                }`}
                aria-pressed={theme === option.id}
                onClick={() => setTheme(option.id)}
              >
                <div
                  className="theme-preview"
                  aria-hidden="true"
                >
                  {option.colors.map((color) => (
                    <span
                      key={color}
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>

                <div className="theme-option-info">
                  <strong>{option.name}</strong>
                  <span>{option.description}</span>
                </div>

                {theme === option.id && (
                  <Check
                    size={19}
                    className="theme-selected-icon"
                    aria-hidden="true"
                  />
                )}
              </button>
            ))}
          </div>

          <p className="theme-panel-footer">
            Your preference is saved automatically.
          </p>
        </section>
      )}
    </div>
  );
}