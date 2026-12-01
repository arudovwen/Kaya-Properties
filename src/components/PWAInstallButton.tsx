import { useState } from 'react';
import { usePWAInstall } from '../hooks/usePWAInstall';

interface PWAInstallButtonProps {
  variant?: 'header' | 'drawer';
}

export function PWAInstallButton({ variant = 'header' }: PWAInstallButtonProps) {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  const buttonClasses =
    variant === 'drawer'
      ? 'w-full py-2.5 px-4 rounded-full bg-primary-fixed text-on-primary-fixed hover:bg-primary-fixed-dim text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer'
      : 'hidden xl:inline-flex items-center justify-center gap-1.5 rounded-full bg-surface-container-lowest/90 border border-primary/15 text-primary hover:border-secondary-fixed-dim hover:bg-surface-container-low px-3.5 h-10 text-xs font-semibold whitespace-nowrap shrink-0 transition-all shadow-[0_1px_4px_rgba(1,45,29,0.05)] cursor-pointer';

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={install}
        className={buttonClasses}
        aria-label="Install Kaya Properties app"
      >
        <span className="material-symbols-outlined text-[16px]">download</span>
        <span>Install App</span>
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          className={buttonClasses}
          aria-label="Install Kaya Properties on iPhone or iPad"
        >
          <span className="material-symbols-outlined text-[16px]">add_to_home_screen</span>
          <span>Install App</span>
        </button>

        {showIOSGuide && (
          <div
            className="fixed inset-0 z-[70] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="ios-install-title"
          >
            <div className="w-full max-w-sm rounded-2xl bg-surface-container-lowest p-6 shadow-2xl space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <img
                    src="/apple-touch-icon.png"
                    alt="Kaya Properties"
                    className="w-11 h-11 rounded-xl shrink-0"
                  />
                  <div>
                    <h3
                      id="ios-install-title"
                      className="font-serif text-lg font-semibold text-primary"
                    >
                      Install Kaya Properties
                    </h3>
                    <p className="text-xs text-on-surface-variant">Add to your iPhone or iPad</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setShowIOSGuide(false)}
                  aria-label="Close installation guide"
                  className="w-8 h-8 rounded-full flex items-center justify-center text-on-surface-variant hover:bg-surface-container cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[18px]">close</span>
                </button>
              </div>

              <ol className="space-y-2.5 text-sm text-on-surface">
                <li className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-primary-fixed text-primary text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                    1
                  </span>
                  <span>
                    Tap the <strong>Share</strong> icon in your Safari toolbar.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-primary-fixed text-primary text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                    2
                  </span>
                  <span>
                    Scroll down and tap <strong>Add to Home Screen</strong>.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-primary-fixed text-primary text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                    3
                  </span>
                  <span>
                    Tap <strong>Add</strong> to open Kaya Properties like a native app.
                  </span>
                </li>
              </ol>

              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="w-full rounded-full bg-primary text-on-primary py-2.5 text-sm font-semibold hover:bg-primary-container transition-colors cursor-pointer"
              >
                Got it
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
}
