import 'dart:ui';
import 'package:flutter/material.dart';
import '../../core/theme/app_colors.dart';

/// Flexible glassmorphism card using BackdropFilter.
/// Use [GlassmorphicContainer] from the glassmorphism package when
/// fixed dimensions are known; use this widget for adaptive layouts.
class GlassCard extends StatelessWidget {
  final Widget child;
  final double borderRadius;
  final EdgeInsets? padding;
  final Color tintColor;
  final double blur;
  final double borderOpacity;
  final double tintOpacity;
  final Gradient? gradient;

  const GlassCard({
    super.key,
    required this.child,
    this.borderRadius = 16,
    this.padding,
    this.tintColor = AppColors.purple,
    this.blur = 20,
    this.borderOpacity = 0.2,
    this.tintOpacity = 0.12,
    this.gradient,
  });

  @override
  Widget build(BuildContext context) {
    return ClipRRect(
      borderRadius: BorderRadius.circular(borderRadius),
      child: BackdropFilter(
        filter: ImageFilter.blur(sigmaX: blur, sigmaY: blur),
        child: Container(
          padding: padding,
          decoration: BoxDecoration(
            borderRadius: BorderRadius.circular(borderRadius),
            gradient: gradient ??
                LinearGradient(
                  begin: Alignment.topLeft,
                  end: Alignment.bottomRight,
                  colors: [
                    tintColor.withOpacity(tintOpacity),
                    AppColors.electricBlue.withOpacity(tintOpacity * 0.4),
                  ],
                ),
            border: Border.all(
              color: Colors.white.withOpacity(borderOpacity),
              width: 1,
            ),
          ),
          child: child,
        ),
      ),
    );
  }
}
