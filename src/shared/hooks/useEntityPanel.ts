import { useCallback } from "react";
import { useSlideOverPanel } from "./useSlideOverPanel";

export type EntityPanelState<TItem> =
  | { type: "form"; mode: "create" }
  | { type: "form"; mode: "edit"; item: TItem }
  | { type: "view"; item: TItem };

export interface UseEntityPanelParams<TItem, TDraft> {
  createEmptyDraft: () => TDraft;
  toDraft: (item: TItem) => TDraft;
  setDraft: (draft: TDraft) => void;
  resetDraft: () => void;
  durationMs?: number;
}

export function useEntityPanel<TItem, TDraft>({
  createEmptyDraft,
  toDraft,
  setDraft,
  resetDraft,
  durationMs = 500,
}: UseEntityPanelParams<TItem, TDraft>) {
  const slideOver = useSlideOverPanel<EntityPanelState<TItem>>({
    durationMs,
    onAfterClose: resetDraft,
  });

  const openCreate = useCallback(() => {
    setDraft(createEmptyDraft());
    slideOver.showPanel({ type: "form", mode: "create" });
  }, [createEmptyDraft, setDraft, slideOver]);

  const openEdit = useCallback(
    (item: TItem) => {
      setDraft(toDraft(item));
      slideOver.showPanel({ type: "form", mode: "edit", item });
    },
    [setDraft, slideOver, toDraft]
  );

  const openView = useCallback(
    (item: TItem) => {
      slideOver.showPanel({ type: "view", item });
    },
    [slideOver]
  );

  return {
    ...slideOver,
    openCreate,
    openEdit,
    openView,
  };
}