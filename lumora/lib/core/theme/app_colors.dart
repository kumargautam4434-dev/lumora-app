import 'package:flutter/material.dart';

/// LUMORA color palette — AMOLED dark, purple + electric blue accent.
class AppColors {
  AppColors._();

  // Base
  static const Color black = Color(0xFF000000);
  static const Color nearBlack = Color(0xFF0A0A0A);
  static const Color surface = Color(0xFF111111);
  static const Color surfaceElevated = Color(0xFF1A1A1A);

  // Brand
  static const Color purple = Color(0xFF7B2FBE);
  static const Color purpleDark = Color(0xFF4A00E0);
  static const Color purpleLight = Color(0xFFAB5DE8);
  static const Color electricBlue = Color(0xFF00D4FF);
  static const Color electricBlueDark = Color(0xFF0066FF);
  static const Color electricBlueLight = Color(0xFF5EE8FF);

  // Text
  static const Color textPrimary = Color(0xFFFFFFFF);
  static const Color textSecondary = Color(0xB3FFFFFF); // 70% white
  static const Color textMuted = Color(0x66FFFFFF);    // 40% white
  static const Color textDisabled = Color(0x33FFFFFF); // 20% white

  // Glass tints
  static const Color glassWhite = Color(0x1AFFFFFF);   // 10%
  static const Color glassBorder = Color(0x33FFFFFF);   // 20%
  static const Color glassPurple = Color(0x267B2FBE);   // 15%
  static const Color glassBlue = Color(0x1A00D4FF);     // 10%

  // Status
  static const Color success = Color(0xFF00E676);
  static const Color warning = Color(0xFFFFB74D);
  static const Color error = Color(0xFFEF5350);

  // Gradients
  static const List<Color> brandGradient = [purple, electricBlue];
  static const List<Color> purpleGlow = [purpleDark, purple];
  static const List<Color> blueGlow = [electricBlueDark, electricBlue];
}
