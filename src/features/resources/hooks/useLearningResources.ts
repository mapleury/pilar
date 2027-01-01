"use client";

import { useEffect, useState } from "react";
import { learningResourceService } from "../../../services/learningResourceService";
import type {
  FormulaItem,
  ResourceTab,
  SubjectFilter,
  VideoItem,
} from "../../../types/resources";
import { useAuth } from "../../auth/context/AuthContext";

function matchesQuery(text: string, query: string): boolean {
  if (!query) return true;
  return text.toLowerCase().includes(query);
}

function filterFormulas(
  items: FormulaItem[],
  subject: SubjectFilter,
  query: string,
  onlyBookmarked: boolean,
  bookmarkedIds: string[]
): FormulaItem[] {
  return items.filter((item) => {
    if (subject !== "Semua" && item.subject !== subject) return false;
    if (onlyBookmarked && !bookmarkedIds.includes(item.id)) return false;
    const haystack = `${item.title} ${item.topic} ${item.expression} ${item.variables}`;
    return matchesQuery(haystack, query);
  });
}

function filterVideos(
  items: VideoItem[],
  subject: SubjectFilter,
  query: string
): VideoItem[] {
  return items.filter((item) => {
    if (subject !== "Semua" && item.subject !== subject) return false;
    const haystack = `${item.title} ${item.topic} ${item.channel} ${item.summary}`;
    return matchesQuery(haystack, query);
  });
}

export function useLearningResources() {
  const { user } = useAuth();
  const userKey = user?.id ?? "guest";
  const isAdmin = user?.role === "admin";

  const [activeTab, setActiveTab] = useState<ResourceTab>("formulas");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSubject, setSelectedSubject] = useState<SubjectFilter>("Semua");
  const [onlyBookmarked, setOnlyBookmarked] = useState(false);
  const [allFormulas, setAllFormulas] = useState<FormulaItem[]>([]);
  const [allVideos, setAllVideos] = useState<VideoItem[]>([]);
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>([]);
  const [watchedIds, setWatchedIds] = useState<string[]>([]);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [activeVideo, setActiveVideo] = useState<VideoItem | null>(null);

  useEffect(() => {
    let active = true;
    Promise.all([
      learningResourceService.getAllFormulas(),
      learningResourceService.getAllVideos(),
      learningResourceService.getBookmarkedFormulaIds(userKey),
      learningResourceService.getWatchedVideoIds(userKey),
    ]).then(([loadedFormulas, loadedVideos, bookmarks, watched]) => {
      if (!active) return;
      setAllFormulas(loadedFormulas);
      setAllVideos(loadedVideos);
      setBookmarkedIds(bookmarks);
      setWatchedIds(watched);
    });
    return () => {
      active = false;
    };
  }, [userKey]);

  const toggleBookmark = async (formulaId: string) => {
    const next = await learningResourceService.toggleFormulaBookmark(userKey, formulaId);
    setBookmarkedIds(next);
  };

  const toggleWatched = async (videoId: string) => {
    const next = await learningResourceService.toggleVideoWatched(userKey, videoId);
    setWatchedIds(next);
  };

  const copyFormula = async (formula: FormulaItem) => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      await navigator.clipboard.writeText(formula.expression);
    }
    setCopiedId(formula.id);
    window.setTimeout(() => {
      setCopiedId((current) => (current === formula.id ? null : current));
    }, 1800);
  };

  const resetFilters = () => {
    setSearchQuery("");
    setSelectedSubject("Semua");
    setOnlyBookmarked(false);
  };

  const removeCustomFormula = async (id: string) => {
    if (!isAdmin) return;
    setAllFormulas(await learningResourceService.deleteCustomFormula(id));
  };

  const removeCustomVideo = async (id: string) => {
    if (!isAdmin) return;
    setAllVideos(await learningResourceService.deleteCustomVideo(id));
  };

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const formulas = filterFormulas(
    allFormulas,
    selectedSubject,
    normalizedQuery,
    onlyBookmarked,
    bookmarkedIds
  );
  const videos = filterVideos(allVideos, selectedSubject, normalizedQuery);

  return {
    isAdmin,
    activeTab,
    searchQuery,
    selectedSubject,
    onlyBookmarked,
    bookmarkedIds,
    watchedIds,
    copiedId,
    activeVideo,
    formulas,
    videos,
    setActiveTab,
    setSearchQuery,
    setSelectedSubject,
    setOnlyBookmarked,
    setActiveVideo,
    toggleBookmark,
    toggleWatched,
    copyFormula,
    removeCustomFormula,
    removeCustomVideo,
    resetFilters,
  };
}
