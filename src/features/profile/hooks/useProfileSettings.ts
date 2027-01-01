"use client";

import { useEffect, useState } from "react";
import {
  DEFAULT_PROFILE_SETTINGS,
  applyAccessibilityToDocument,
  profileService,
} from "../../../services/profileService";
import type {
  AccessibilitySettings,
  DifficultyLevel,
  GradeOption,
  ProfileSettings,
  TargetSubject,
} from "../../../types/auth";
import { useAuth } from "../../auth/context/AuthContext";

export function useProfileSettings() {
  const { user, updateUserProfile } = useAuth();
  const [fullName, setFullName] = useState(user?.fullName ?? "");
  const [school, setSchool] = useState(user?.profile?.school ?? "");
  const [grade, setGrade] = useState<GradeOption>(user?.profile?.grade ?? "12/SMK");
  const [targets, setTargets] = useState<TargetSubject[]>(
    user?.profile?.targets ?? ["TKA", "Matematika"]
  );
  const [difficulty, setDifficulty] = useState<DifficultyLevel>(
    user?.profile?.difficulty ?? "Menengah"
  );
  const [settings, setSettings] = useState<ProfileSettings>(DEFAULT_PROFILE_SETTINGS);
  const [isSaving, setIsSaving] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  useEffect(() => {
    if (!user) return;
    setFullName(user.fullName);
    if (user.profile) {
      setSchool(user.profile.school);
      setGrade(user.profile.grade);
      setTargets(user.profile.targets);
      setDifficulty(user.profile.difficulty);
    }
    let active = true;
    profileService.getSettings(user.id).then((saved) => {
      if (!active) return;
      setSettings(saved);
      applyAccessibilityToDocument(saved.accessibility);
    });
    return () => { active = false; };
  }, [user]);

  const toggleTarget = (subject: TargetSubject) => {
    setTargets((prev) => {
      if (prev.includes(subject)) {
        return prev.length > 1 ? prev.filter((t) => t !== subject) : prev;
      }
      return [...prev, subject];
    });
  };

  const updateAccessibility = (patch: Partial<AccessibilitySettings>) => {
    const nextAccessibility = { ...settings.accessibility, ...patch };
    const nextSettings = { ...settings, accessibility: nextAccessibility };
    setSettings(nextSettings);
    applyAccessibilityToDocument(nextAccessibility);
    if (user) {
      void profileService.saveSettings(user.id, nextSettings);
    }
  };

  const saveAccountProfile = async () => {
    if (!fullName.trim()) {
      setStatusMessage("Nama lengkap tidak boleh kosong.");
      return;
    }
    setIsSaving(true);
    setStatusMessage(null);
    const result = await updateUserProfile({
      fullName: fullName.trim(),
      profile: { school: school.trim(), grade, targets, difficulty },
    });
    setIsSaving(false);
    setStatusMessage(
      result.success
        ? "Profil pelajar berhasil disimpan."
        : result.error ?? "Gagal menyimpan profil."
    );
  };

  const savePreferences = async () => {
    if (!user) return;
    setIsSaving(true);
    setStatusMessage(null);
    await profileService.saveSettings(user.id, settings);
    setIsSaving(false);
    setStatusMessage("Pengaturan target TKA & pengingat berhasil disimpan.");
  };

  const saveAdminIdentity = async () => {
    if (!fullName.trim()) {
      setStatusMessage("Nama admin tidak boleh kosong.");
      return;
    }
    setIsSaving(true);
    setStatusMessage(null);
    const result = await updateUserProfile({
      fullName: fullName.trim(),
      profile: {
        school: school.trim() || "Tim Akademik Pilar",
        grade,
        targets,
        difficulty,
      },
    });
    setIsSaving(false);
    setStatusMessage(
      result.success
        ? "Identitas Admin berhasil disimpan."
        : result.error ?? "Gagal menyimpan identitas."
    );
  };

  return {
    fullName,
    school,
    grade,
    targets,
    difficulty,
    settings,
    isSaving,
    statusMessage,
    setFullName,
    setSchool,
    setGrade,
    toggleTarget,
    setDifficulty,
    setSettings,
    updateAccessibility,
    saveAccountProfile,
    saveAdminIdentity,
    savePreferences,
  };
}
