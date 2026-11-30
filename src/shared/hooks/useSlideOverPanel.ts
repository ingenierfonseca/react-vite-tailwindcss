// hooks/useSlideOverPanel.ts
import { useCallback, useEffect, useRef, useState } from "react";

interface UseSlideOverPanelOptions<TPanel> {
  durationMs?: number;
  onAfterClose?: () => void;
}

export function useSlideOverPanel<TPanel extends { type: string }>(
  options: UseSlideOverPanelOptions<TPanel> = {}
) {
  const { durationMs = 500, onAfterClose } = options;

  const [panelVisible, setPanelVisible] = useState(false);
  const [panel, setPanel] = useState<TPanel | null>(null);

  const closeWaiters = useRef<Array<() => void>>([]);
  const closeTimer = useRef<number | null>(null);
  const animationFrame = useRef<number | null>(null);
  const afterCloseRef = useRef(onAfterClose);
  afterCloseRef.current = onAfterClose;

  const resolveCloseWaiters = useCallback(() => {
    closeWaiters.current.splice(0).forEach((resolve) => resolve());
  }, []);

  const clearTimers = useCallback(() => {
    if (closeTimer.current !== null) {
      window.clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
    if (animationFrame.current !== null) {
      window.cancelAnimationFrame(animationFrame.current);
      animationFrame.current = null;
    }
  }, []);

  useEffect(() => {
    return () => {
      clearTimers();
      resolveCloseWaiters();
    };
  }, [clearTimers, resolveCloseWaiters]);

  const showPanel = useCallback(
    (nextPanel: TPanel) => {
      clearTimers();
      resolveCloseWaiters();
      setPanel(nextPanel);

      if (!panelVisible) {
        animationFrame.current = window.requestAnimationFrame(() => {
          setPanelVisible(true);
          animationFrame.current = null;
        });
      }
    },
    [clearTimers, panelVisible, resolveCloseWaiters]
  );

  const closePanel = useCallback((): Promise<void> => {
    setPanelVisible(false);
    if (closeTimer.current !== null) {
      window.clearTimeout(closeTimer.current);
    }

    return new Promise((resolve) => {
      closeWaiters.current.push(resolve);
      closeTimer.current = window.setTimeout(() => {
        setPanel(null);
        afterCloseRef.current?.();
        closeTimer.current = null;
        resolveCloseWaiters();
      }, durationMs);
    });
  }, [durationMs, resolveCloseWaiters]);

  return {
    panel,
    panelVisible,
    showPanel,
    closePanel,
  };
}